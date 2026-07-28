import express from "express";
import { getAllCourses, addCourse, deleteCourse } from "../models/courseModel.js";
import { getAllUsers, deleteUser, updateUserRole } from "../models/userModel.js";
import { bookingsDB } from "../db/datastore.js";

const router = express.Router();

function isAdmin(req, res, next) {
  if (req.session && req.session.user && req.session.user.role === "admin") {
    return next();
  }
  res.status(403).send("403 Forbidden: You do not have administrator access.");
}

router.get("/", isAdmin, async (req, res) => {
  try {
    const courses = await getAllCourses();
    for (let course of courses) {
      course.bookings = await bookingsDB.count({ courseId: course._id });
    }
    
    // NEW: Fetch all users to display on the admin dashboard
    const users = await getAllUsers();
    
    res.render("admin", { user: req.session.user, courses: courses, users: users });
  } catch (error) {
    console.error("Error loading admin dashboard:", error);
    res.status(500).send("Internal Server Error");
  }
});

router.post("/add-course", isAdmin, async (req, res) => {
  await addCourse(req.body);
  res.redirect("/admin");
});

router.post("/delete-course", isAdmin, async (req, res) => {
  await deleteCourse(req.body.id);
  res.redirect("/admin");
});

// --- NEW: User Management Routes ---
router.post("/delete-user", isAdmin, async (req, res) => {
  // Prevent the admin from accidentally deleting themselves
  if (req.body.id !== req.session.user._id) {
    await deleteUser(req.body.id);
  }
  res.redirect("/admin");
});

router.post("/make-admin", isAdmin, async (req, res) => {
  await updateUserRole(req.body.id, 'admin');
  res.redirect("/admin");
});

export default router;