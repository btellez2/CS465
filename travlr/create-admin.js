require('dotenv').config();

const mongoose = require('mongoose');
require('./app_api/models/user');

const User = mongoose.model('users');

async function createAdmin() {
    try {
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!email || !password || password.length < 8) {
            throw new Error('Provide an email and a password of at least 8 characters.');
        }

        await mongoose.connect(
            process.env.MONGODB_URI ||
            'mongodb://127.0.0.1:27017/travlr'
        );

        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            console.log('Administrator already exists.');
            return;
        }

        const user = new User({
            name: 'Travlr Administrator',
            email: email
        });

        user.setPassword(password);

        await user.save();

        console.log('Administrator created successfully.');

    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
