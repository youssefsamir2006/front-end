const router = require('express').Router();
let Car = require('../models/car.model');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

router.route('/').get((req, res) => {
  const { minPrice, maxPrice } = req.query;
  const filter = {};

  if (minPrice) {
    filter.price = { ...filter.price, $gte: Number(minPrice) };
  }
  if (maxPrice) {
    filter.price = { ...filter.price, $lte: Number(maxPrice) };
  }

  Car.find(filter).populate('user', 'name')
    .then(cars => res.json(cars))
    .catch(err => res.status(400).json('Error: ' + err));
});

// @route   GET api/cars/my-cars
// @desc    Get all cars for the logged-in user
// @access  Private
router.get('/my-cars', auth, async (req, res) => {
  try {
    const cars = await Car.find({ user: req.user.id }).populate('user', 'name');
    res.json(cars);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/cars/:id
// @desc    Update a car
// @access  Private
router.put('/:id', [auth, upload.single('carPicture')], async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ msg: 'Car not found' });
    }

    // Check user
    if (car.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    const { make, model, year, price, description } = req.body;

    // Update fields
    if (make) car.make = make;
    if (model) car.model = model;
    if (year) car.year = year;
    if (price) car.price = price;
    if (description) car.description = description;
    if (req.file) {
      car.imageUrl = '/uploads/' + req.file.filename;
    }

    await car.save();

    res.json(car);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Car not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/cars/:id
// @desc    Delete a car
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ msg: 'Car not found' });
    }

    // Check user
    if (car.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ msg: 'User not authorized' });
    }

    await Car.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Car removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Car not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;
