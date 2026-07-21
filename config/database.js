const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const connectDB = async () => {
  const { MONGO_URI, DB_USER, DB_PASS, DB_HOST = 'localhost', DB_PORT = '27017', DB_NAME = 'backend_practice' } = process.env;

  const uri = MONGO_URI ||
    `mongodb://${DB_USER && DB_PASS ? `${encodeURIComponent(DB_USER)}:${encodeURIComponent(DB_PASS)}@` : ''}${DB_HOST}:${DB_PORT}/${DB_NAME}`;

  try {
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
