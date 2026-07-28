import { usersDB } from '../db/datastore.js';

// --- Existing Functions (Registration & Login) ---
export async function createUser(user) { 
    return await usersDB.insert(user); 
}

export async function findUser(username) { 
    return await usersDB.findOne({ username }); 
}

// --- NEW: Admin Management Functions ---

// Get all users (so admins can view a list of everyone)
export async function getAllUsers() {
    return await usersDB.find({});
}

// Get a single user by ID (helpful for targeting updates)
export async function getUserById(id) {
    return await usersDB.findOne({ _id: id });
}

// Update a user's privileges (role)
export async function updateUserRole(id, newRole) {
    // $set ensures we only update the role, not their username or password
    return await usersDB.update({ _id: id }, { $set: { role: newRole } });
}

// Delete a user
export async function deleteUser(id) {
    return await usersDB.remove({ _id: id });
}