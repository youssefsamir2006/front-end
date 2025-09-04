const router = require('express').Router();
const User = require('../models/user.model');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// @route   GET api/users
// @desc    Get all users
// @access  Admin
router.get('/', [auth, admin], async (req, res) => {
  try {
    const users = await User.find().select('-password'); // Exclude passwords from the result
    res.json(users);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/users/:id/role
// @desc    Update a user's role
// @access  Admin
router.put('/:id/role', [auth, admin], async (req, res) => {
  const { role } = req.body;

  // Basic validation
  if (!role || !['user', 'admin'].includes(role)) {
    return res.status(400).json({ msg: 'Invalid role specified.' });
  }

  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    user.role = role;
    await user.save();

    res.json({ msg: 'User role updated successfully.', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'User not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;
