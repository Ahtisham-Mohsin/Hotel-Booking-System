import express from 'express';
import bodyParser from 'body-parser';
import morgan from 'morgan';
import cors from 'cors';
import dotenv from 'dotenv';
import ConnectDB from './config/connection.js';

// Routes
import userRoutes from './routes/user.route.js';
import hotelRoutes from './routes/hotel.route.js';
import cityRoutes from './routes/city.routes.js';
import bookingRoutes from './routes/booking.route.js';
import roomRoutes from './routes/room.route.js';
import contactRoutes from './routes/contact.route.js';
import authRoutes from './routes/authRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173", // React dev server
    credentials: true,
  })
);
// Routes
app.use('/api/users', userRoutes);       // role-based user routes
app.use('/api/auth', authRoutes);        // login/register
app.use('/api/cities', cityRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/contact', contactRoutes);

// Connect to MongoDB
ConnectDB();

// Sample Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});