const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const authRoutes = require('./routes/auth');
const expensesRoutes = require('./routes/expenses');

const app = express();

app.use(express.json());
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (req, res) => {
  res.json({ message: 'API Working' });
});

app.use('/', authRoutes);
app.use('/expenses', expensesRoutes);

module.exports = app;
