import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import signupRoutes from './Routes/signupRoutes.js';
import loginRoutes from './Routes/loginRoutes.js';
import productRoutes from './Routes/productRoutes.js';
import profileRoutes from './Routes/profileRoutes.js';
import contactRoutes from './Routes/contactRoutes.js';
import adminRoutes from './Routes/adminRoutes.js';
import publicRoutes from './Routes/publicRoutes.js';
import favoriteRoutes from './Routes/favoriteRoutes.js';

const app = express();

const requiredEnvironmentVariables = ['MONGO_URI', 'ACCESS_TOKEN_SECRET'];

for (const variableName of requiredEnvironmentVariables) {
    if (!process.env[variableName]) {
        console.error(`Missing environment variable: ${variableName}`);
        process.exit(1);
    }
}

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true
}));

app.use(express.json({ limit: '10mb' }));

app.use('/pages', (req, res, next) => {
    console.log("Request received:", req.method, req.url);
    next();
});

app.use('/pages', signupRoutes);
app.use('/pages', loginRoutes);
app.use('/pages', productRoutes);
app.use('/pages', profileRoutes);
app.use('/pages', contactRoutes);
app.use('/pages', publicRoutes);
app.use('/pages', favoriteRoutes);
app.use('/pages', adminRoutes);


const PORT = process.env.PORT || process.env.port || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('MongoDB connection failed:', error.message);
        process.exit(1);
    });

export default app;