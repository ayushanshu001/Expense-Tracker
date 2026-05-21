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

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const totalExpenses = await prisma.expense.count({
            where: {
                userId: req.userId,
            },
        });

        const expenses = await prisma.expense.findMany({
            where: {
                userId: req.userId,
            },

            skip: skip,

            take: limit,

            orderBy: {
                createdAt: "desc",
            },
        });

        const totalPages = Math.ceil(totalExpenses / limit);

        res.json({
            data: expenses,
            pagination: {
                totalExpenses,
                totalPages,
                currentPage: page,
                limit,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1,
            },
        });

    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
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
        const updatedExpense = await prisma.expense.update({
            where: { id },
            data: { title, amount },
        });
        res.json(updatedExpense);
    }
    catch (err) {
        res.status(500).json({
            message: "Internal server error",
        });
    }
}

module.exports = { createExpense, getExpenses, deleteExpense, updateExpense };
