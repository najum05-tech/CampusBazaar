
import { verifyAccessToken } from '../Utils/tokens.js';
import Signup from '../Models/Signup.js';

// Verify JWT token and retrieve the user's current database role
export const requireAuth = async (req, res, next) => {    // control flow pass karne k liye istimal hota hai
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        const token = authHeader.split(' ')[1];
        const payload = verifyAccessToken(token);

        if (!payload.sub) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        // Get the latest user information from MongoDB
        const user = await Signup.findById(payload.sub)
            .select('_id email role status')
            .lean();

        if (!user) {
            return res.status(401).json({
                message: 'User account not found'
            });
        }

        if (user.status !== 'Active') {
            return res.status(403).json({
                message: 'Your account is not active'
            });
        }

        req.user = {
            id: String(user._id),
            _id: String(user._id),
            email: user.email,
            role: user.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};


// Generic role guard
export const authorize = (...allowedRoles) => (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    const currentRole = String(req.user.role || '')
        .trim()
        .toLowerCase();

    const permittedRoles = allowedRoles.map(role =>
        String(role).trim().toLowerCase()
    );

    if (!permittedRoles.includes(currentRole)) {
        return res.status(403).json({
            message: 'Insufficient permissions'
        });
    }

    next();
};


// Backward-compatible admin middleware
export const requireAdmin = authorize('Admin');
