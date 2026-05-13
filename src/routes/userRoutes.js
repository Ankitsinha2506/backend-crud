const express = require('express');

const {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} = require('../controllers/userController');

const router = express.Router();

/*
  REST API Routes

  POST   /api/users       -> Create User
  GET    /api/users       -> Get All Users
  GET    /api/users/:id   -> Get Single User
  PUT    /api/users/:id   -> Update User
  DELETE /api/users/:id   -> Delete User
*/


// Create User
router.post('/', createUser);

// Get All Users
router.get('/', getAllUsers);

// Get Single User
router.get('/:id', getUserById);

// Update User
router.put('/:id', updateUser);

// Delete User
router.delete('/:id', deleteUser);

module.exports = router;