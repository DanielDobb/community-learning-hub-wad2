import express from 'express';
import { getAllCourses } from '../models/courseModel.js';

const router = express.Router();

// Home Page: Information overview, classes, and location
router.get('/', (req, res) => {
    // We pass req.session.user so the template knows if someone is logged in
    res.render('home', { user: req.session?.user });
});

// View Details of current and upcoming courses
router.get('/courses', async (req, res) => {
    try {
        const courses = await getAllCourses();
        res.render('courses', { 
            courses: courses,
            user: req.session?.user // Pass session state for the navbar
        });
    } catch (error) {
        console.error("Error fetching courses:", error);
        res.status(500).send("500 Internal Server Error: Could not load courses.");
    }
});

// User Login Page
router.get('/login', (req, res) => {
    // UX Polish: If they are already logged in, redirect them away from the login form
    if (req.session && req.session.user) {
        if (req.session.user.role === 'admin') {
            return res.redirect('/admin');
        }
        return res.redirect('/dashboard'); // Standard user dashboard (we will fix this route soon!)
    }
    
    res.render('login');
});

export default router;