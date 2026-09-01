import mongoose from 'mongoose';
import { app } from './app';

const start = async () => {
  console.log('Starting Up');
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log('Connected to MongoDb');
  } catch (err) {
    console.error(err);
  }

  // Start server
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT} `);
  });
};

start();
