import { coursesDB } from '../db/datastore.js';

// Get all courses (for the public list and admin dashboard)
export async function getAllCourses() { 
    return await coursesDB.find({}); 
}

// NEW: Get a single course by its unique ID (for details page or edit form)
export async function getCourseById(id) {
    return await coursesDB.findOne({ _id: id });
}

// Add a new course
export async function addCourse(course) { 
    return await coursesDB.insert(course); 
}

// NEW: Update an existing course
export async function updateCourse(id, updatedData) {
    // $set tells NeDB to only update the provided fields, leaving others intact
    return await coursesDB.update({ _id: id }, { $set: updatedData });
}

// Delete a course
export async function deleteCourse(id) { 
    return await coursesDB.remove({ _id: id }); 
}