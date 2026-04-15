const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const User = require('../models/User');

const users = [
    // Admin
    {
        name: 'Admin User',
        mobileNumber: '9999999999',
        email: 'admin@annapurna.gov.in',
        password: 'admin123',
        role: 'admin',
        adminId: 'ADMIN001',
        department: 'Food & Civil Supplies',
        district: 'Head Office',
        isActive: true
    },
    // Shop Keeper
    {
        name: 'Suresh Gupta',
        mobileNumber: '9876543210',
        email: 'shop@annapurna.gov.in',
        password: 'shop123',
        role: 'shop_keeper',
        shopId: 'SHOP001',
        shopName: 'Sector 12 Fair Price Shop',
        shopCode: 'FPS123',
        isActive: true
    },
    // Beneficiary
    {
        name: 'Aarav Sharma',
        mobileNumber: '9876543211',
        email: 'aarav@example.com',
        password: '123456',
        role: 'beneficiary',
        rationCardNumber: 'RC1234567890',
        familyMembers: 4,
        monthlyEntitlement: 35,
        isActive: true
    }
];

const seedUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Hash passwords
        for (let user of users) {
            user.password = await bcrypt.hash(user.password, 10);
        }
        
        await User.deleteMany();
        await User.insertMany(users);
        
        console.log('✅ Users seeded successfully!');
        console.log('\n🔐 Login Credentials:');
        console.log('👑 Admin: ADMIN001 / admin123');
        console.log('🏪 Shop Keeper: FPS123 / shop123');
        console.log('👤 Beneficiary: RC1234567890 / 123456');
        
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedUsers();