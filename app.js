const express = require('express')
const jwt = require("jsonwebtoken")
const dotenv = require('dotenv')
dotenv.config();
const jwt1 = require('./utils/jwt')
const protect = require('./middleware/authMiddleware')
const connectDB = require('./config/db');

const app = express();
// const router = express.Router();

app.use(express.json());
connectDB();

app.use('/api/auth', jwt1);

app.use('/profile', protect, async (req, res) => {
  res.json(req.user);
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

