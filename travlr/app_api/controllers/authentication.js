const passport = require('passport');
const mongoose = require('mongoose');

const User = mongoose.model('users');

// Register a new user
const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (
        typeof name !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string' ||
        !name.trim() ||
        !email.trim() ||
        password.length < 8
    ) {
        return res.status(400).json({
            message: 'Valid name, email, and password are required'
        });
    }

    try {
        const existingUser = await User.findOne({
            email: email.trim().toLowerCase()
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email already registered'
            });
        }

        const user = new User({
            name: name.trim(),
            email: email.trim().toLowerCase()
        });

        user.setPassword(password);

        await user.save();

        return res.status(201).json({
            token: user.generateJwt()
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};

// Authenticate an existing user
const login = (req, res) => {
    if (
        typeof req.body.email !== 'string' ||
        typeof req.body.password !== 'string' ||
        !req.body.email ||
        !req.body.password
    ) {
        return res.status(400).json({
            message: 'Email and password are required'
        });
    }

    passport.authenticate('local', {
        session: false
    }, (error, user, info) => {

        if (error) {
            return res.status(500).json({
                message: 'Authentication failed'
            });
        }

        if (!user) {
            return res.status(401).json({
                message: info?.message || 'Invalid credentials'
            });
        }

        return res.status(200).json({
            token: user.generateJwt()
        });

    })(req, res);
};

module.exports = {
    register,
    login
};

