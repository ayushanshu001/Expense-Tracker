const express = require('express');
const auth = require('../middleware/auth');
const { createExpense, getExpenses, deleteExpense, updateExpense } = require('../controllers/expenseController');

const router = express.Router();

router.post('/', auth, createExpense);
router.get('/', auth, getExpenses);
router.delete('/:id', auth, deleteExpense);
router.put('/:id', auth, updateExpense);

module.exports = router;
