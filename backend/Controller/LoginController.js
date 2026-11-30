
import Signup from '../Models/Signup.js';
import bcrypt from 'bcryptjs';
import { signAccessToken } from '../Utils/tokens.js';

const LoginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email?.trim() || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Find user by email
        const normalizedEmail = email.trim().toLowerCase();
        const user = await Signup.findOne({ email: normalizedEmail }).select('+password');

        if (!user) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Check password (all stored passwords are bcrypt hashes after migration)
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        // Assign Admin role to the designated admin account
        if (
            process.env.ADMIN_EMAIL &&
            user.email === process.env.ADMIN_EMAIL.trim().toLowerCase() &&
            user.role !== 'Admin'
        ) {
            user.role = 'Admin';
            await user.save();
        }

        // Create JWT access token
        const token = signAccessToken(user);

        return res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email,
                role: user.role
            },
            token: token
        });

    } catch (error) {
        console.error('Login error:', error.message);

        return res.status(500).json({
            message: 'Internal server error'
        });
    }
};

export default LoginController;
