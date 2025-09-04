const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const realEstateSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  bedrooms: { type: Number, required: true },
  bathrooms: { type: Number, required: true },
  imageUrl: { type: String, required: true },
}, {
  timestamps: true,
});

const RealEstate = mongoose.model('RealEstate', realEstateSchema);

module.exports = RealEstate;
