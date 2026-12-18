if (process.env.NODE_ENV !== 'production') {
    require('dotenv').config();
}

const express = require('express');
const mongoose = require('mongoose');
const ejs = require('ejs');
const engine = require('ejs-mate');
const path = require('path');
const Listing = require('./models/listing.js');
const app = express();
app.set('trust proxy', 1);
const methodOverride = require('method-override');
const wrapAsync = require('./utils/wrapAsync.js');
const ExpressError = require('./utils/expressErr.js');
const Review = require('./models/review.js');
const { listingSchema, reviewSchema } = require('./Schema.js');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const flash = require('connect-flash');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');

const listingRouter = require('./routes/listing.js');
const userRouter = require('./routes/user.js');

// Database connection (try Atlas, fallback to local)
const atlasUrl = process.env.ATLAS_URI;
const localUrl = process.env.LOCAL_MONGO || 'mongodb://127.0.0.1:27017/airbnb';

async function connectWithFallback() {
    if (process.env.NODE_ENV === 'production' && !atlasUrl) {
        throw new Error('ATLAS_URI is required in production');
    }

    if (atlasUrl) {
        try {
            await mongoose.connect(atlasUrl);
            console.log('Connected to Atlas DB');
            return atlasUrl;
        } catch (e) {
            console.warn('Atlas connection failed, falling back to local MongoDB:', e.message);
        }
    }
    // try local
    try {
        await mongoose.connect(localUrl);
        console.log('Connected to local MongoDB');
        return localUrl;
    } catch (e) {
        console.error('Failed to connect to any MongoDB instance:', e);
        throw e;
    }
}

// Middleware setup
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// View engine setup
app.engine('ejs', engine);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Initialize store, session, flash and passport after DB connect
(async () => {
    let activeDb;
    try {
        activeDb = await connectWithFallback();
    } catch (e) {
        console.error('Database initialization failed — server will still run but DB features will not work.');
        if (process.env.NODE_ENV === 'production') {
            console.error('Production database initialization failed. Set ATLAS_URI and restart the service.');
            process.exit(1);
        }
        // start server anyway without sessions
        app.use((req, res, next) => {
            res.locals.success = [];
            res.locals.error = [];
            res.locals.currUser = null;
            next();
        });

        // minimal routes so the server can respond
        app.get('/', (req, res) => res.redirect('/listings'));
        app.use('/listings', listingRouter);
        app.use('/', userRouter);

        app.all('/*path', (req, res) => {
            res.status(404).send('404 - Page Not Found');
        });

        app.use((err, req, res, next) => {
            console.error('Error deleting listing:', err);
            const { statusCode = 500, message = 'Something went wrong' } = err;
            res.status(statusCode).send('Error: ' + message);
        });

        const port = process.env.PORT || 8080;
        app.listen(port, () => console.log(`App is listening on port ${port}`));
        return;
    }

    const store = MongoStore.create({
        mongoUrl: activeDb,
        crypto: { secret: process.env.SESSION_SECRET || 'mysupersecretcode' },
        touchAfter: 24 * 60 * 60,
    });

    store.on('error', function (e) {
        console.error('Session store error', e);
    });

    const sessionOption = {
        store,
        secret: process.env.SESSION_SECRET || 'mysupersecretcode',
        resave: false,
        saveUninitialized: true,
        cookie: {
            maxAge: 7 * 24 * 60 * 60 * 1000,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
        },
    };

    app.use(session(sessionOption));
    app.use(flash());

    app.use(passport.initialize());
    app.use(passport.session());
    passport.use(new LocalStrategy(User.authenticate()));

    passport.serializeUser(User.serializeUser());
    passport.deserializeUser(User.deserializeUser());

    app.use((req, res, next) => {
        res.locals.success = req.flash('success');
        res.locals.error = req.flash('error');
        res.locals.currUser = req.user;
        next();
    });

    // Routes
    app.get('/', (req, res) => res.redirect('/listings'));
    app.use('/listings', listingRouter);
    app.use('/', userRouter);

    app.all('/*path', (req, res) => {
        res.status(404).send('404 - Page Not Found');
    });

    app.use((err, req, res, next) => {
        console.error('Error deleting listing:', err);
        const { statusCode = 500, message = 'Something went wrong' } = err;
        res.status(statusCode).send('Error: ' + message);
    });

    // start server after DB + session are ready
    const port = process.env.PORT || 8080;
    app.listen(port, () => {
        console.log(`App is listening on port ${port}`);
    });
})();


module.exports = app;
