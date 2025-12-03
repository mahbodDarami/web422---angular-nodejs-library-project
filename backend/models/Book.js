const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    author: { type: String, required: true },
    isbn: { type: String, required: true },
    category: { type: String, default: 'General' },
    description: { type: String },
    coverImage: { type: String },
    available: { type: Boolean, default: true }
});

module.exports = mongoose.model('Book', BookSchema);
