const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    bookID: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
    userID: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    borrowDate: { type: Date, default: Date.now },
    returnDate: { type: Date },
    status: { type: String, enum: ['borrowed', 'returned'], default: 'borrowed' }
});

module.exports = mongoose.model('Transaction', TransactionSchema);
