// import mongoose package
const mongoose = require('mongoose');

// function to connect to the database
const connectDB = async () => {
    try {
        // connect to the database using the connection string from environment variables
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected Successfully...");
    } catch (err) {
        console.log("Database Connection Error: ", err.message);

        // Exit application if database connection fails.
        process.exit(1);
    }
}

// export the connectDB function to be used in other files
module.exports = connectDB;