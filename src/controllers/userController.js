// Import User Services
const userService = require('../services/userService');

// Import mongoose for MongoDB ObjectId validation
const mongoose = require('mongoose');


/*
    Controller :
    Handles Requests and Responses for User-related operations

    Why we use Controller?
    -> To separate request/response handling from business logic
    -> Keeps code clean and maintainable
    -> Makes project scalable
*/


// ======================================================
// CREATE USER CONTROLLER
// ======================================================

const createUser = async (req, res) => {

    try {

        /*
            req.body contains data coming from frontend/client

            Example:
            {
                "name": "Ankit",
                "email": "ankit@gmail.com",
                "age": 24
            }
        */

        const user = await userService.createUserService(req.body);

        // Success Response
        res.status(201).json({
            success: true,
            message: "User Created Successfully",
            data: user
        });

    } catch (err) {

        // Error Response
        res.status(500).json({
            success: false,
            message: "Error Creating User",
            error: err.message
        });
    }
};



// ======================================================
// GET ALL USERS CONTROLLER
// ======================================================

const getAllUsers = async (req, res) => {

    try {

        // Fetch all users from database
        const users = await userService.getAllUsersService();

        // Success Response
        res.status(200).json({
            success: true,
            message: "Users Retrieved Successfully",
            data: users
        });

    } catch (err) {

        // Error Response
        res.status(500).json({
            success: false,
            message: "Error Retrieving Users",
            error: err.message
        });
    }
};



// ======================================================
// GET SINGLE USER CONTROLLER
// ======================================================

const getUserById = async (req, res) => {

    try {

        // Extract ID from URL params
        const { id } = req.params;

        /*
            Validate MongoDB ObjectId

            Why?
            Prevents MongoDB crash errors like:

            Cast to ObjectId failed
        */

        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
        }

        // Fetch single user by ID
        const user = await userService.getUserByIdService(id);

        // Check if user exists
        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        // Success Response
        res.status(200).json({
            success: true,
            message: "User Retrieved Successfully",
            data: user
        });

    } catch (err) {

        // Error Response
        res.status(500).json({
            success: false,
            message: "Error Retrieving User",
            error: err.message
        });
    }
};



// ======================================================
// UPDATE USER CONTROLLER
// ======================================================

const updateUser = async (req, res) => {

    try {

        // Extract ID from params
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
        }

        /*
            Update user using:
            -> ID
            -> Updated data from req.body
        */

        const user = await userService.updateUserService(
            id,
            req.body
        );

        // Check if user exists
        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        // Success Response
        res.status(200).json({
            success: true,
            message: "User Updated Successfully",
            data: user
        });

    } catch (err) {

        // Error Response
        res.status(500).json({
            success: false,
            message: "Error Updating User",
            error: err.message
        });
    }
};



// ======================================================
// DELETE USER CONTROLLER
// ======================================================

const deleteUser = async (req, res) => {

    try {

        // Extract ID from params
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {

            return res.status(400).json({
                success: false,
                message: "Invalid User ID"
            });
        }

        // Delete user from database
        const user = await userService.deleteUserService(id);

        // Check if user exists
        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        // Success Response
        res.status(200).json({
            success: true,
            message: "User Deleted Successfully",
            data: user
        });

    } catch (err) {

        // Error Response
        res.status(500).json({
            success: false,
            message: "Error Deleting User",
            error: err.message
        });
    }
};



// ======================================================
// EXPORT CONTROLLERS
// ======================================================

module.exports = {
    createUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};