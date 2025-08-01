const User = require('../model/user'); // Import the User model

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll(); // Fetch all users from the database
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

exports.getUserById = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await User.findByPk(userId); // Fetch user by primary key
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user" });
  }
};

exports.createUser = async (req, res) => {
  const userData = req.body; // Get user data from request body
  try {
    const newUser = await User.create(userData); // Create and save a new user
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: "Error creating user" });
  }
};

exports.updateUser = async (req, res) => {
  const userId = req.params.id;
  const updatedData = req.body; // Get updated data from request body
  try {
    const [updatedRowsCount] = await User.update(updatedData, { where: { id: userId } }); // Update user by ID
    if (updatedRowsCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    const updatedUser = await User.findByPk(userId); // Fetch the updated user
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: "Error updating user" });
  }
};

exports.deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const deletedRowsCount = await User.destroy({ where: { id: userId } }); // Delete user by ID
    if (deletedRowsCount === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting user" });
  }
};