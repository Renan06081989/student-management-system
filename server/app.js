const authRoutes = require('./routes/auth.routes');

// Health check
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const studentRoutes = require('./routes/student.routes');
require('dotenv').config();

const app = express();
app.use(express.json());
// Middleware CORS antes das rotas
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.urlencoded({ extended: true }));
app.use('/auth', authRoutes);

// Test database connection
sequelize.authenticate()
  .then(() => console.log('Database connected...'))
  .catch(err => console.error('Unable to connect to the database:', err));

// Sync models
sequelize.sync({ alter: true })
  .then(() => console.log('Models synced...'))
  .catch(err => console.error('Error syncing models:', err));

// Routes
app.use('/api/students', studentRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: 'Something broke!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;