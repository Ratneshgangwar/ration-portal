const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Local MongoDB connection
        const conn = await mongoose.connect('mongodb://localhost:27017/annapurna', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
        console.log(`📊 Database: ${conn.connection.name}`);
        
        return conn;
    } catch (error) {
        console.error(`❌ MongoDB Connection Error: ${error.message}`);
        console.log('\n⚠️  Trying to connect without MongoDB...');
        return null;
    }
};

module.exports = connectDB;