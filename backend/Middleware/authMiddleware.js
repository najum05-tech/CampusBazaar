
import { verifyAccessToken } from '../Utils/tokens.js';

// Verify JWT token
export const requireAuth = (req, res, next) => {
    try {
        // Retrieve token from Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                message: 'Authentication required'
            });
        }

        const token = authHeader.split(' ')[1];

        // Verify token
        const payload = verifyAccessToken(token);
        if (!payload.sub) {
            return res.status(401).json({
                message: 'Invalid or expired token'
            });
        }

        // Store authenticated user information
        req.user = {
            id: payload.sub,
            _id: payload.sub,
            email: payload.email,
            role: payload.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: 'Invalid or expired token'
        });
    }
};

// Generic role guard, like authorize() in the reference.
export const authorize = (...allowedRoles) => (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
            message: 'Insufficient permissions'
        });
    }

    next();
};

// Backward-compatible alias: existing adminRoutes.js usage keeps working.
export const requireAdmin = authorize('Admin');
