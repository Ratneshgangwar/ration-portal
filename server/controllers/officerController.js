const Officer = require('../models/Officer');
const Shop = require('../models/Shop');
const User = require('../models/User');
const RationAllocation = require('../models/RationAllocation');
const Distribution = require('../models/Distribution');
const bcrypt = require('bcryptjs');

// @desc    Officer Login
const officerLogin = async (req, res) => {
    try {
        const { officerId, password } = req.body;
        const officer = await Officer.findOne({ officerId });
        
        if (!officer || !(await bcrypt.compare(password, officer.password))) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: officer._id, role: 'officer' }, process.env.JWT_SECRET);
        
        res.json({ success: true, token, officer: { id: officer._id, name: officer.name, role: 'officer' } });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Allocate Ration to Shop
const allocateRation = async (req, res) => {
    try {
        const { shopId, commodities, month, totalQuantity } = req.body;
        const officerId = req.user.id;
        
        const officer = await Officer.findById(officerId);
        const shop = await Shop.findOne({ shopId });
        
        if (!shop) {
            return res.status(404).json({ success: false, message: 'Shop not found' });
        }
        
        const allocation = new RationAllocation({
            allocatedBy: officerId,
            officerName: officer.name,
            shopId: shop.shopId,
            shopName: shop.shopName,
            month,
            commodities,
            totalQuantity,
            status: 'pending'
        });
        
        await allocation.save();
        
        res.json({ success: true, message: 'Ration allocated successfully', data: allocation });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get All Allocations (Track Ration)
const getAllAllocations = async (req, res) => {
    try {
        const allocations = await RationAllocation.find().sort({ createdAt: -1 });
        
        // Get summary stats
        const stats = {
            totalAllocated: allocations.reduce((sum, a) => sum + a.totalQuantity, 0),
            pendingDeliveries: allocations.filter(a => a.status === 'pending').length,
            inTransit: allocations.filter(a => a.status === 'in_transit').length,
            completed: allocations.filter(a => a.status === 'completed').length
        };
        
        res.json({ success: true, stats, data: allocations });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update Allocation Status (Track)
const updateAllocationStatus = async (req, res) => {
    try {
        const { allocationId, status, deliveryDate } = req.body;
        
        const allocation = await RationAllocation.findOne({ allocationId });
        if (!allocation) {
            return res.status(404).json({ success: false, message: 'Allocation not found' });
        }
        
        allocation.status = status;
        if (deliveryDate) allocation.deliveryDate = deliveryDate;
        await allocation.save();
        
        // If delivered, update shop inventory
        if (status === 'delivered') {
            const shop = await Shop.findOne({ shopId: allocation.shopId });
            if (shop) {
                shop.currentStock.rice += allocation.commodities.rice?.quantity || 0;
                shop.currentStock.wheat += allocation.commodities.wheat?.quantity || 0;
                shop.currentStock.sugar += allocation.commodities.sugar?.quantity || 0;
                await shop.save();
            }
        }
        
        res.json({ success: true, message: 'Status updated successfully', data: allocation });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Dashboard Stats
const getOfficerDashboard = async (req, res) => {
    try {
        const officer = await Officer.findById(req.user.id);
        
        const totalBeneficiaries = await User.countDocuments({ role: 'beneficiary' });
        const totalShops = await Shop.countDocuments();
        const totalDistributions = await Distribution.countDocuments();
        const totalAllocated = await RationAllocation.aggregate([
            { $group: { _id: null, total: { $sum: "$totalQuantity" } } }
        ]);
        
        // Monthly distribution chart data
        const monthlyData = await Distribution.aggregate([
            { $group: { _id: { $month: "$distributionDate" }, total: { $sum: "$totalQuantity" } } },
            { $sort: { "_id": 1 } }
        ]);
        
        res.json({
            success: true,
            stats: {
                totalBeneficiaries,
                totalShops,
                totalDistributions,
                totalAllocated: totalAllocated[0]?.total || 0
            },
            chartData: monthlyData
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
    officerLogin,
    allocateRation,
    getAllAllocations,
    updateAllocationStatus,
    getOfficerDashboard
};