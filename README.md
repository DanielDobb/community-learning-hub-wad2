# Community Learning Hub

A web application built for adult learners to browse and enrol in short courses. Built with Node.js, Express, NeDB, and Mustache.

## Prerequisites
- Node.js installed on your machine.

## Installation & Setup
1. Clone this repository to your local machine.
2. Open a terminal in the project directory.
3. Run the following command to install the required dependencies:
   npm install

## Seeding the Database (Initial Data)
To populate the application with sample courses and test users, run the included seed script before starting the server:
node seed.js

## Running the Application
Start the server by running:
node app.js

The application will be available at: http://localhost:3000

## Test Credentials
After running the seed script, you can log in with the following accounts:
- **Admin User:** Username: `admin` | Password: `password123`
- **Standard User:** Username: `student` | Password: `password123`
