const express = require('express');
const router = express.Router();
const { expressjwt: jwt } = require('express-jwt');

const tripsController = require('../controllers/trips');
const authController = require('../controllers/authentication');

// JWT authentication middleware
const auth = jwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['HS256']
});

// Public trip endpoints
router.get('/trips', tripsController.tripsList);
router.get('/trips/:tripCode', tripsController.tripsFindByCode);

// Protected administrative endpoints
router.post('/trips', auth, tripsController.tripsAddTrip);
router.put('/trips/:tripCode', auth, tripsController.tripsUpdateTrip);
router.delete('/trips/:tripCode', auth, tripsController.tripsDeleteTrip);

// Authentication endpoints
router.post('/register', auth, authController.register);
router.post('/login', authController.login);

module.exports = router;
