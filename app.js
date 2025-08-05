const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

const userRoute = require('./router/userRoute');
const stockRoute = require('./router/stock');
const sequelize = require('./config/db');

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(cors());

// Error handling middleware for JSON parsing errors
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ error: 'Invalid JSON format' });
  }
  next();
});

// Register routes
app.use("/user", userRoute);
app.use("/stock", stockRoute);

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // Avoid using { alter: true } in production
    console.log('Connection has been established successfully.');
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
})();
