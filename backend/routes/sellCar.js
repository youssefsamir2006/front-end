const router = require('express').Router();
const upload = require('../middleware/upload');
const Car = require('../models/car.model');
const auth = require('../middleware/auth');

// @route   POST /api/sell-car
// @desc    Create a new car listing from user submission
// @access  Private
router.post('/', [auth, upload.single('carPicture')], async (req, res) => {
  // Destructuring new and renamed fields
  const { make, carModel, productionYear, price, description } = req.body;

  // Updated validation
  if (!make || !carModel || !productionYear || !price || !description || !req.file) {
    return res.status(400).json({ msg: 'Please enter all fields and upload a picture.' });
  }

  try {
    const newCar = new Car({
      make,
      model: carModel, // Map carModel from form to model field
      year: productionYear,
      price,
      description,
      imageUrl: '/uploads/' + req.file.filename, // Map carPicture to imageUrl
      user: req.user.id
    });

    const savedCar = await newCar.save();

    res.json(savedCar); // Return the newly created car object

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
