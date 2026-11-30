import jwt from 'jsonwebtoken';

// Configurable lifetime; current behavior (15m) is preserved by default.
const ACCESS_TTL = process.env.ACCESS_TOKEN_EXPIRES_IN || '15m';

// One place for signing and verifying access tokens, like utils/tokens.js in the reference.
export const signAccessToken = (user, extra = {}) =>
    jwt.sign(
        {
            id: String(user._id),
            email: user.email,
            role: user.role,
            ...extra
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            algorithm: 'HS256',
            subject: String(user._id),
            expiresIn: ACCESS_TTL
        }
    );

export const verifyAccessToken = (token) =>
    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
        algorithms: ['HS256']
    });
