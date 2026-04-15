const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'my_secret_key');
            
            // For demo, create a mock user if not in DB
            let user = await User.findById(decoded.id);
            if (!user) {
                // Mock user for testing
                user = {
                    _id: decoded.id,
                    name: 'Demo User',
                    role: decoded.role || 'beneficiary',
                    isActive: true
                };
            }
            req.user = user;
            next();
        } catch (error) {
            res.status(401).json({ success: false, message: 'Not authorized, token failed' });
        }
    }
    
    if (!token) {
        res.status(401).json({ success: false, message: 'Not authorized, no token' });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: `Role ${req.user.role} is not authorized` 
            });
        }
        next();
    };
};

module.exports = { protect, authorize };