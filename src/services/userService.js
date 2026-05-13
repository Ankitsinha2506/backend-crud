const User = require('../models/userModel');

/*
    User Service Layer : Contains Database Logic.
    Why? : To separate business logic from controller logic and to make the code more modular and maintainable.
*/

// Create User
const createUserService = async (data) => {
    return await User.create(data);
};

// Get All Users
const getAllUsersService = async () => {
    return await User.find();
}

// Get Single User
const getUserByIdService = async (id) => {
    return await User.findById(id);
}

// Update User
const updateUserService = async (id, data) => {
    return await User.findByIdAndUpdate(
        id, data,
        {
            new: true
        }
    );
};

// Delete User
const deleteUserService = async (id) => {
    return await User.findByIdAndDelete(id);
};

// Export Services
module.exports = {
    createUserService,
    getAllUsersService,
    getUserByIdService,
    updateUserService,
    deleteUserService
}