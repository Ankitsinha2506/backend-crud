const mongoose = require('mongoose');

/*
    User Schema : Define Structure of User Document (User Table) in MongoDB.
*/

const userSchema = new mongoose.Schema({
    // User Name
    name: {
        type: String,
        required: true
    },
    // User Email
    email: {
        type: String,
        required: true,
        unique: true
    },
    // User Age
    age: {
        type: Number,
        required: true
    }
}, {
    /*
        timestamps: true will automatically add createdAt and updatedAt fields to the schema.
    */
    timestamps: true

});

// Create Model
const User = mongoose.model("User", userSchema);

// Export Model
module.exports = User;