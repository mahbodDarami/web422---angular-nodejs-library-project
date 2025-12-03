const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Book = require('../models/Book');

// Borrow a book
router.post('/borrow', async (req, res) => {
    try {
        const { bookID, userID } = req.body;

        // Check if book is available
        const book = await Book.findById(bookID);
        if (!book || !book.available) {
            return res.status(400).json({ message: 'Book is not available' });
        }

        const transaction = new Transaction({ bookID, userID, status: 'borrowed' });
        await transaction.save();

        // Update book availability
        book.available = false;
        await book.save();

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Return a book
router.post('/return', async (req, res) => {
    try {
        const { bookID, userID } = req.body;

        const transaction = await Transaction.findOne({ bookID, userID, status: 'borrowed' });
        if (!transaction) {
            return res.status(400).json({ message: 'No active borrow record found' });
        }

        transaction.status = 'returned';
        transaction.returnDate = Date.now();
        await transaction.save();

        // Update book availability
        const book = await Book.findById(bookID);
        book.available = true;
        await book.save();

        res.json({ message: 'Book returned successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get user's active transactions
router.get('/user/:userId', async (req, res) => {
    try {
        const transactions = await Transaction.find({ userID: req.params.userId, status: 'borrowed' })
            .populate('bookID');
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
