import express from 'express';
import { createUser, findUser } from '../models/userModel.js';
import { bookingsDB, coursesDB } from '../db/datastore.js'; // Added database imports

const router = express.Router();

router.post('/register', async (req, res) => {
    try {
        const newUser = { username: req.body.username, password: req.body.password, role: 'user' };
        await createUser(newUser);
        res.redirect('/login');
    } catch (error) {
        res.status(500).send("Error registering user.");
    }
});

router.post('/login', async (req, res) => {
    try {
        const user = await findUser(req.body.username);
        if (user && user.password === req.body.password) {
            req.session.user = { _id: user._id, username: user.username, role: user.role };
            if (req.session.user.role === 'admin') return res.redirect('/admin');
            return res.redirect('/user/dashboard');
        } else {
            res.status(401).send('Login failed: Invalid username or password');
        }
    } catch (error) {
        res.status(500).send("Internal server error during login.");
    }
});

// --- NEW: Handle Course Enrolment ---
router.post('/enrol', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    
    try {
        const booking = {
            userId: req.session.user._id,
            courseId: req.body.courseId,
            enrolmentDate: new Date()
        };
        await bookingsDB.insert(booking);
        res.redirect('/user/dashboard');
    } catch (error) {
        res.status(500).send("Error enrolling in course.");
    }
});

// --- UPDATED: Student Dashboard showing their courses ---
router.get('/dashboard', async (req, res) => {
    if (!req.session.user) return res.redirect('/login');
    
    try {
        // Find all bookings for this specific user
        const userBookings = await bookingsDB.find({ userId: req.session.user._id });
        
        // Look up the actual course details for each booking
        const enrolledCourses = [];
        for (let booking of userBookings) {
            const course = await coursesDB.findOne({ _id: booking.courseId });
            if (course) enrolledCourses.push(course);
        }
        
        res.render('dashboard', { 
            user: req.session.user, 
            enrolledCourses: enrolledCourses 
        });
    } catch (error) {
        res.status(500).send("Error loading dashboard.");
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy(() => res.redirect('/'));
});

export default router;