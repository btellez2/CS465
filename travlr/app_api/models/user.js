const mongoose = require('mongoose');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true,
        trim: true
    },
    name: {
        type: String,
        required: true
    },
    hash: String,
    salt: String
});

// Hash the user's password
userSchema.methods.setPassword = function(password) {
    this.salt = crypto.randomBytes(16).toString('hex');

    this.hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        600000,
        64,
        'sha512'
    ).toString('hex');
};

// Validate the user's password
userSchema.methods.validPassword = function(password) {
    const hash = crypto.pbkdf2Sync(
        password,
        this.salt,
        600000,
        64,
        'sha512'
    );

    const storedHash = Buffer.from(this.hash, 'hex');

    return hash.length === storedHash.length &&
        crypto.timingSafeEqual(hash, storedHash);
};

// Generate authentication token
userSchema.methods.generateJwt = function() {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            name: this.name
        },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );
};

mongoose.model('users', userSchema);
