import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import eventRoutes from './routes/event.routes.js';
import registrationRoutes from './routes/registration.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req, res) => res.send('Campus Event API is running'));
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);

app.use((err, req, res, next) => {
  if (err.code === 11000)
    return res.status(409).json({ message: 'This student is already registered for this event' });
  const bad = err.name === 'ValidationError' || err.name === 'CastError';
  res.status(bad ? 400 : err.status || 500).json({ message: err.message });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`Server on port ${PORT}`)));
