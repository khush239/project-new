import express from 'express';
import { createExpense, deleteExpense, getAllExpenses } from '../database/db';
import { parseExpense } from '../services/aiService';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { input } = req.body;

        if (!input || typeof input !== 'string') {
            return res.status(400).json({ success: false, error: 'Invalid input provided' });
        }

        const parsed = await parseExpense(input);

        const expense = await createExpense({
            amount: parsed.amount,
            currency: parsed.currency,
            category: parsed.category,
            description: parsed.description,
            merchant: parsed.merchant,
            original_input: parsed.original_input
        });

        res.status(201).json({ success: true, expense });

    } catch (error: any) {
        console.error('Error adding expense:', error);
        res.status(400).json({ success: false, error: error.message || 'Failed to process expense' });
    }
});

router.get('/', async (req, res) => {
    try {
        const expenses = await getAllExpenses();
        res.json({ success: true, expenses });
    } catch (error) {
        console.error('Error fetching expenses:', error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const success = await deleteExpense(id);

        if (success) {
            res.json({ success: true, message: 'Expense deleted successfully' });
        } else {
            res.status(404).json({ success: false, error: 'Expense not found' });
        }
    } catch (error) {
        console.error('Error deleting expense:', error);
        res.status(500).json({ success: false, error: 'Internal server error' });
    }
});

export default router;
