import { usersDB, coursesDB } from './db/datastore.js';

async function seedDatabase() {
    console.log("Clearing old data...");
    await usersDB.remove({}, { multi: true });
    await coursesDB.remove({}, { multi: true });

    console.log("Inserting Admin and Standard User...");
    await usersDB.insert([
        { username: "admin", password: "password123", role: "admin" },
        { username: "student", password: "password123", role: "user" }
    ]);

    console.log("Inserting sample courses...");
    await coursesDB.insert([
        {
            name: "Digital Skills Workshop",
            description: "A weekend intensive on basic web literacy, email etiquette, and online safety.",
            sessions: 2,
            duration: "4 hours per session",
            dates: "Oct 12 - Oct 13",
            times: "10:00 AM - 2:00 PM",
            location: "Main IT Lab",
            price: "Free"
        },
        {
            name: "Beginner Spanish",
            description: "An 8-week course introducing basic conversational Spanish for travel and fun.",
            sessions: 8,
            duration: "1.5 hours per session",
            dates: "Every Tuesday, starting Oct 15",
            times: "6:30 PM - 8:00 PM",
            location: "Room 4B",
            price: "£40"
        },
        {
            name: "Introduction to Pottery",
            description: "Learn the basics of hand-building and wheel throwing in our fully equipped studio.",
            sessions: 6,
            duration: "2 hours per session",
            dates: "Every Thursday, starting Oct 17",
            times: "7:00 PM - 9:00 PM",
            location: "Art Studio 1",
            price: "£65"
        },
        {
            name: "Creative Writing Masterclass",
            description: "Overcome writer's block and develop your own short stories with peer feedback.",
            sessions: 4,
            duration: "3 hours per session",
            dates: "Nov 2 - Nov 23 (Saturdays)",
            times: "1:00 PM - 4:00 PM",
            location: "Library Annex",
            price: "£30"
        },
        {
            name: "Yoga & Mindfulness",
            description: "A relaxing evening session combining gentle Hatha yoga with guided meditation.",
            sessions: 10,
            duration: "1 hour per session",
            dates: "Every Monday, starting Oct 14",
            times: "6:00 PM - 7:00 PM",
            location: "Community Hall",
            price: "£50"
        }
    ]);
}

seedDatabase();