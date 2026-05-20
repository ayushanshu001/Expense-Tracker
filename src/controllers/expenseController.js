const prisma = require('../prisma');

async function createExpense(req, res) {
    try {
        const { title, amount } = req.body;

        const expense = await prisma.expense.create({
            data: {
                title,
                amount,
                userId: req.userId,
            },
        });

        res.json(expense);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function getExpenses(req, res) {
    try {
        const expenses = await prisma.expense.findMany({
            where: {
                userId: req.userId,
            },
        });

        res.json(expenses);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

async function deleteExpense(req, res) {
    try {
        const { id } = req.params;

        const expense = await prisma.expense.findFirst({
            where: {
                id,
                userId: req.userId,
            },
        });

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found",
            });
        }

        await prisma.expense.delete({
            where: { id },
        });

        res.json({
            message: "Expense deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

async function updateExpense(req, res) {
    try {
        const { id } = req.params;
        const { title, amount } = req.body;

        const expense = await prisma.expense.findUnique({
            where: { id: parseInt(id) },
        });

        if (!expense) {
            return res.status(404).json({ message: 'Expense not found' });
        }

        const updatedExpense = await prisma.expense.update({
            where: { id: parseInt(id) },
            data: { title, amount },
        });

        res.json(updatedExpense);
    } catch (error) {
        res.status(500).json({ message: 'Internal server error' });
    }
}

module.exports = { createExpense, getExpenses, deleteExpense, updateExpense };
