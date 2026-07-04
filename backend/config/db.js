const mongoose = require('mongoose');

let mongoServer = null;

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', true);
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 3000,
      autoIndex: process.env.NODE_ENV !== 'production',
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (err) {
    console.warn('⚠️  MongoDB not available at MONGO_URI, starting in-memory MongoDB...');
    console.warn(`   (${err.message})`);

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongoServer = await MongoMemoryServer.create();
      const uri = mongoServer.getUri();
      const conn = await mongoose.connect(uri, { autoIndex: true });
      console.log(`✅ In-memory MongoDB started: ${conn.connection.host}/${conn.connection.name}`);
    } catch (memErr) {
      console.error('❌ Failed to start in-memory MongoDB:', memErr.message);
      process.exit(1);
    }
  }
};

// Graceful shutdown helper - call this to stop in-memory server
const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
    mongoServer = null;
    console.log('In-memory MongoDB stopped.');
  }
};

module.exports = connectDB;
module.exports.disconnectDB = disconnectDB;