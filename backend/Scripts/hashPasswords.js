import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Signup from '../Models/Signup.js';

// bcrypt hashes start with $2a$, $2b$ or $2y$. Anything else is a plain-text
// password and needs to be replaced. This makes the script safe to re-run.
const isHashed = (value) =>
    typeof value === 'string' && /^\$2[aby]\$\d{2}\$/.test(value);

try {
    await mongoose.connect(process.env.MONGO_URI);

    // password has select:false in the model, so ask for it explicitly.
    const docs = await Signup.find().select('+password');
    let hashed = 0;

    for (const doc of docs) {
        if (!doc.password || isHashed(doc.password)) continue;

        doc.password = await bcrypt.hash(doc.password, 10);
        await doc.save();
        hashed++;
    }

    console.log(`Signup: ${hashed} hashed, ${docs.length - hashed} already hashed/skipped`);
    console.log('Password migration complete');
} catch (error) {
    console.error('Password migration failed:', error);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
