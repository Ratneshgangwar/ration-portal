const User = require('../models/User');
const Distribution = require('../models/Distribution');

// Get Shop Keeper Dashboard
const getShopDashboard = async (req, res) => {
    try {
        const shop = await User.findById(req.user.id);
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const todayDistributions = await Distribution.countDocuments({
            shopId: shop.shopId,
            createdAt: { $gte: today }
        });
        
        const recentDistributions = await Distribution.find({ shopId: shop.shopId })
            .sort({ createdAt: -1 })
            .limit(10);
        
        const totalBeneficiaries = await Distribution.distinct('rationCardNumber', { shopId: shop.shopId });
        
        res.json({
            success: true,
            shop: {
                name: shop.name,
                shopId: shop.shopId,
                shopName: shop.shopName,
                shopCode: shop.shopCode,
                mobileNumber: shop.mobileNumber,
                isActive: shop.isActive
            },
            stats: {
                todayDistributions,
                totalBeneficiariesServed: totalBeneficiaries.length,
                totalDistributions: await Distribution.countDocuments({ shopId: shop.shopId })
            },
            recentDistributions
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Search Beneficiary
const searchBeneficiary = async (req, res) => {
    try {
        const { rationCardNumber } = req.params;
        
        const beneficiary = await User.findOne({ 
            rationCardNumber: rationCardNumber.toUpperCase(),
            role: 'beneficiary',
            isActive: true
        }).select('-password');
        
        if (!beneficiary) {
            return res.status(404).json({ success: false, message: 'Beneficiary not found' });
        }
        
        res.json({
            success: true,
            data: {
                name: beneficiary.name,
                rationCardNumber: beneficiary.rationCardNumber,
                familyMembers: beneficiary.familyMembers || 1,
                monthlyEntitlement: beneficiary.monthlyEntitlement || 35,
                mobileNumber: beneficiary.mobileNumber
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Distribute Ration
const distributeRation = async (req, res) => {
    try {
        const { rationCardNumber, quantity, method } = req.body;
        const shopId = req.user.shopId;
        
        const beneficiary = await User.findOne({ rationCardNumber: rationCardNumber.toUpperCase() });
        
        if (!beneficiary) {
            return res.status(404).json({ success: false, message: 'Beneficiary not found' });
        }
        
        // Create distribution record
        const distribution = new Distribution({
            rationCardNumber: beneficiary.rationCardNumber,
            beneficiaryName: beneficiary.name,
            shopId,
            shopName: req.user.shopName,
            quantity,
            verificationMethod: method,
            status: 'completed'
        });
        
        await distribution.save();
        
        res.json({
            success: true,
            message: `Successfully distributed ${quantity} kg to ${beneficiary.name}`,
            data: distribution
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    getShopDashboard,
    searchBeneficiary,
    distributeRation
};