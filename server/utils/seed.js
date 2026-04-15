const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
dotenv.config();

const Officer = require('../models/Officer');
const Shop = require('../models/Shop');

const officers = [
    {
        officerId: 'OFF001',
        name: 'Rajesh Kumar',
        designation: 'District Supply Officer',
        department: 'Food & Civil Supplies',
        district: 'North District',
        mobileNumber: '9876543201',
        email: 'rajesh@annapurna.gov.in',
        password: 'officer123',
        permissions: { canAllocateRation: true, canApproveShops: true, canViewReports: true, canManageBeneficiaries: true }
    }
];

const shops = [
    {
        shopId: 'FPS001',
        shopName: 'Sector 12 Fair Price Shop',
        shopCode: 'FPS123',
        address: 'Sector 12, Main Market',
        city: 'New Delhi',
        pincode: '110001',
        ownerName: 'Suresh Gupta',
        mobileNumber: '9876543222',
        email: 'fps001@annapurna.gov.in',
        password: 'shop123',
        currentStock: { rice: 5000, wheat: 3000, sugar: 1000 }
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Hash passwords
        for (let officer of officers) {
            officer.password = await bcrypt.hash(officer.password, 10);
        }
        for (let shop of shops) {
            shop.password = await bcrypt.hash(shop.password, 10);
        }
        
        await Officer.deleteMany();
        await Shop.deleteMany();
        
        await Officer.insertMany(officers);
        await Shop.insertMany(shops);
        
        console.log('✅ Officers and Shops seeded successfully!');
        console.log('Officer Login: OFF001 / officer123');
        console.log('Shop Login: FPS123 / shop123');
        
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedDatabase();