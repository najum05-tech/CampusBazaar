
import Signup from '../Models/Signup.js';
import bcrypt from 'bcryptjs';

export const SignupController = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName?.trim() || !email?.trim() || !password) {
            return res.status(400).json({ message: 'Full name, email and password are required' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters' });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new Signup({
            fullName: fullName.trim(),
            email: email.trim().toLowerCase(),
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({ message: "User registered successfully" });

    } catch (error) {
        console.error("Signup error:", error.message);

        if (error.code === 11000) {
            return res.status(409).json({ message: 'Email already registered' });
        }

        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: 'Error registering user' });
    }
};
