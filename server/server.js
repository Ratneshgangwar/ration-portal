const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ========================================
// IN-MEMORY USER DATABASE
// ========================================
const users = [
    {
        id: 1,
        name: 'Aarav Sharma',
        mobileNumber: '9876543211',
        password: '123456',
        role: 'beneficiary',
        rationCardNumber: 'RC1234567890',
        familyMembers: 4,
        monthlyEntitlement: 35,
        distributedThisMonth: 20,
        cardType: 'BPL',
        isActive: true
    },
    {
        id: 2,
        name: 'Suresh Gupta',
        mobileNumber: '9876543210',
        password: 'shop123',
        role: 'shop_keeper',
        shopId: 'SHOP001',
        shopName: 'Sector 12 Fair Price Shop',
        shopCode: 'FPS123',
        isActive: true
    },
    {
        id: 3,
        name: 'Admin User',
        mobileNumber: '9999999999',
        password: 'admin123',
        role: 'admin',
        adminId: 'ADMIN001',
        department: 'Food & Civil Supplies',
        district: 'Head Office',
        isActive: true
    }
];

// ========================================
// TEST ROUTE - Check if server is running
// ========================================
app.get('/api/test', (req, res) => {
    res.json({ 
        message: '✅ Annapurna Server is running!',
        timestamp: new Date().toISOString(),
        status: 'success'
    });
});

// ========================================
// HEALTH CHECK
// ========================================
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Server is healthy',
        uptime: process.uptime()
    });
});

// ========================================
// ROOT ROUTE
// ========================================
app.get('/', (req, res) => {
    res.json({ 
        name: 'Annapurna Ration System API',
        version: '1.0.0',
        status: 'Active',
        endpoints: {
            test: '/api/test',
            health: '/api/health',
            login: '/api/auth/login'
        }
    });
});

// ========================================
// LOGIN API
// ========================================
app.post('/api/auth/login', (req, res) => {
    console.log('\n========================================');
    console.log('📝 Login Request Received:');
    console.log('   Username:', req.body.username);
    console.log('   Role:', req.body.role);
    console.log('========================================\n');
    
    const { username, password, role } = req.body;
    
    // Validation
    if (!username || !password || !role) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please provide username, password and role' 
        });
    }
    
    // Find user based on role
    let user = null;
    
    if (role === 'beneficiary') {
        user = users.find(u => u.role === 'beneficiary' && u.rationCardNumber === username);
    } else if (role === 'shop_keeper') {
        user = users.find(u => u.role === 'shop_keeper' && u.shopCode === username);
    } else if (role === 'admin') {
        user = users.find(u => u.role === 'admin' && u.adminId === username);
    }
    
    if (!user) {
        console.log('❌ User not found:', username);
        return res.status(401).json({ 
            success: false, 
            message: 'Invalid credentials - User not found' 
        });
    }
    
    // Check password
    if (user.password !== password) {
        console.log('❌ Wrong password for:', username);
        return res.status(401).json({ 
            success: false, 
            message: 'Invalid credentials - Wrong password' 
        });
    }
    
    // Generate simple token
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString('base64');
    
    // Prepare response
    const responseData = {
        success: true,
        token: token,
        user: {
            id: user.id,
            name: user.name,
            mobileNumber: user.mobileNumber,
            role: user.role,
            isActive: user.isActive
        }
    };
    
    // Add role-specific data
    if (user.role === 'shop_keeper') {
        responseData.user.shopId = user.shopId;
        responseData.user.shopName = user.shopName;
        responseData.user.shopCode = user.shopCode;
    } else if (user.role === 'admin') {
        responseData.user.adminId = user.adminId;
    } else {
        responseData.user.rationCardNumber = user.rationCardNumber;
        responseData.user.familyMembers = user.familyMembers;
        responseData.user.monthlyEntitlement = user.monthlyEntitlement;
    }
    
    console.log('✅ Login Successful! User:', user.name, 'Role:', user.role);
    
    res.json(responseData);
});

// ========================================
// REGISTER API
// ========================================
app.post('/api/auth/register', (req, res) => {
    const { name, mobileNumber, password, rationCardNumber } = req.body;
    
    const existingUser = users.find(u => u.mobileNumber === mobileNumber);
    
    if (existingUser) {
        return res.status(400).json({ success: false, message: 'User already exists' });
    }
    
    const newUser = {
        id: users.length + 1,
        name,
        mobileNumber,
        password,
        role: 'beneficiary',
        rationCardNumber,
        familyMembers: 1,
        monthlyEntitlement: 35,
        distributedThisMonth: 0,
        cardType: 'BPL',
        isActive: true
    };
    
    users.push(newUser);
    
    res.status(201).json({ 
        success: true, 
        message: 'Registration successful! Please login.'
    });
});

// ========================================
// USER PROFILE API
// ========================================
app.get('/api/user/profile', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    
    if (!token) {
        return res.status(401).json({ success: false, message: 'No token provided' });
    }
    
    try {
        const decoded = Buffer.from(token, 'base64').toString();
        const userId = parseInt(decoded.split(':')[0]);
        const user = users.find(u => u.id === userId);
        
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        
        const { password, ...userWithoutPassword } = user;
        res.json({ success: true, data: userWithoutPassword });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
});

// ========================================
// ADMIN STATS
// ========================================
app.get('/api/admin/stats', (req, res) => {
    const beneficiaries = users.filter(u => u.role === 'beneficiary').length;
    const shops = users.filter(u => u.role === 'shop_keeper').length;
    const admins = users.filter(u => u.role === 'admin').length;
    
    res.json({
        success: true,
        stats: {
            totalBeneficiaries: beneficiaries,
            totalShops: shops,
            totalAdmins: admins,
            totalDistributions: 18670
        }
    });
});

// ========================================
// SHOP DASHBOARD
// ========================================
app.get('/api/shop/dashboard', (req, res) => {
    res.json({
        success: true,
        shop: {
            name: 'Suresh Gupta',
            shopId: 'SHOP001',
            shopName: 'Sector 12 Fair Price Shop',
            shopCode: 'FPS123'
        },
        stats: {
            todayDistributions: 12,
            totalBeneficiariesServed: 450
        }
    });
});

// ========================================
// SEARCH BENEFICIARY
// ========================================
app.get('/api/shop/beneficiary/:rationCardNumber', (req, res) => {
    const beneficiary = users.find(u => u.role === 'beneficiary' && u.rationCardNumber === req.params.rationCardNumber);
    
    if (!beneficiary) {
        return res.status(404).json({ success: false, message: 'Beneficiary not found' });
    }
    
    res.json({
        success: true,
        data: {
            name: beneficiary.name,
            rationCardNumber: beneficiary.rationCardNumber,
            familyMembers: beneficiary.familyMembers,
            monthlyEntitlement: beneficiary.monthlyEntitlement
        }
    });
});

// ========================================
// DISTRIBUTE RATION
// ========================================
app.post('/api/shop/distribute', (req, res) => {
    res.json({
        success: true,
        message: 'Ration distributed successfully'
    });
});

// ========================================
// 404 HANDLER
// ========================================
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        message: `Route ${req.url} not found` 
    });
});

// ========================================
// START SERVER
// ========================================
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log('\n========================================');
    console.log('🚀 Annapurna Server Started Successfully!');
    console.log('========================================');
    console.log(`📡 Server URL: http://localhost:${PORT}`);
    console.log(`📝 Test API: http://localhost:${PORT}/api/test`);
    console.log(`🔐 Login API: http://localhost:${PORT}/api/auth/login`);
    console.log('========================================');
    console.log('\n🔑 Demo Credentials:');
    console.log('   👤 Beneficiary: RC1234567890 / 123456');
    console.log('   🏪 Shop Keeper: FPS123 / shop123');
    console.log('   👑 Admin: ADMIN001 / admin123');
    console.log('========================================\n');
});