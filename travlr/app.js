require('dotenv').config();
var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var hbs = require('hbs');
var cors = require('cors');
var passport = require('passport');

// Website routes
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var travelersRouter = require('./app_server/routes/index');

// Connect to MongoDB and register the Trip model
require('./app_api/models/db');
require('./app_api/config/passport');

// API routes
var apiRouter = require('./app_api/routes/index');

var app = express();

app.use(cors({
    origin: 'http://localhost:4200'
}));


// View engine setup
app.set('views', [
    path.join(__dirname, 'app_server/views'),
    path.join(__dirname, 'views')
]);

app.set('view engine', 'hbs');

hbs.registerPartials(
    path.join(__dirname, 'app_server/views/partials')
);

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(passport.initialize());
app.use(express.static(path.join(__dirname, 'public')));

// Website routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/', travelersRouter);

// API routes
app.use('/api', apiRouter);
// Handle unauthorized API requests
app.use(function(err, req, res, next) {
    if (err.name === 'UnauthorizedError') {
        return res.status(401).json({
            message: 'Unauthorized access'
        });
    }

    next(err);
});

// Catch 404 errors
app.use(function(req, res, next) {
    next(createError(404));
});

// Error handler
app.use(function(err, req, res, next) {
    res.locals.message = err.message;
    res.locals.error =
        req.app.get('env') === 'development' ? err : {};

    res.status(err.status || 500);
    res.render('error');
});

module.exports = app;
