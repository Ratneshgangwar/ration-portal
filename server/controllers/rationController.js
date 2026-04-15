const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Otp = require('../models/Otp');

// @desc    Collect Ration using OTP
// @route   POST /api/ration/collect-with-otp
// @access  Private
const blockchainService = require('../services/blockchainService');

// Add this to your existing collectRationWithOtp or collectRationWithQr function
// After saving transaction to MongoDB, add blockchain record

async function recordOnBlockchain(transaction, user) {
    try {
        const blockData = {
            transactionId: transaction.transactionId,
            rationCardNumber: transaction.rationCardNumber,
            beneficiaryName: transaction.beneficiaryName,
            quantity: transaction.quantity,
            shopId: transaction.shopId,
            verificationMethod: transaction.verificationMethod,
            timestamp: transaction.timestamp,
            previousBalance: user.distributedThisMonth - transaction.quantity,
            newBalance: user.distributedThisMonth
        };
        
        const blockchainRecord = blockchainService.recordRationTransaction(blockData);
        
        // Update transaction with blockchain info
        transaction.blockchainRecorded = true;
        transaction.blockIndex = blockchainRecord.blockIndex;
        transaction.blockHash = blockchainRecord.blockHash;
        transaction.previousBlockHash = blockchainRecord.previousHash;
        await transaction.save();
        
        return blockchainRecord;
    } catch (error) {
        console.error('Blockchain recording failed:', error);
        // Don't fail the transaction if blockchain fails
        return null;
    }
}
const collectRationWithOtp = async (req, res) => {
    try {
        const { otp, shopId } = req.body;
        const userId = req.user.id;
        
        const user = await User.findById(userId);
        
        // Check quota
        if (user.distributedThisMonth >= user.monthlyEntitlement) {
            return res.status(400).json({ message: 'Monthly quota already exhausted' });
        }

        // Verify OTP
        const otpRecord = await Otp.findOne({
            mobileNumber: user.mobileNumber,
            otp,
            purpose: 'ration_collection',
            isUsed: false,
            expiresAt: { $gt: new Date() }
        });

        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP' });
        }

        // Calculate remaining quota
        const remaining = user.monthlyEntitlement - user.distributedThisMonth;
        
        // Update user
        user.distributedThisMonth = user.monthlyEntitlement;
        user.lastDistributionDate = new Date();
        await user.save();

        // Mark OTP as used
        otpRecord.isUsed = true;
        await otpRecord.save();

        // Create transaction
        const transaction = await Transaction.create({
            rationCardNumber: user.rationCardNumber,
            beneficiaryName: user.headName,
            quantity: remaining,
            shopId,
            verificationMethod: 'OTP',
            otpUsed: otp
        });

        res.json({
            message: `Successfully collected ${remaining} kg of ration`,
            quantity: remaining,
            transaction
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Collect Ration using QR
// @route   POST /api/ration/collect-with-qr
// @access  Private
const collectRationWithQr = async (req, res) => {
    try {
        const { qrData, shopId } = req.body;
        
        // Extract ration card from QR data
        const rationCardNumber = qrData.split('_')[1];
        
        const user = await User.findOne({ rationCardNumber });
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.distributedThisMonth >= user.monthlyEntitlement) {
            return res.status(400).json({ message: 'Monthly quota already exhausted' });
        }

        const remaining = user.monthlyEntitlement - user.distributedThisMonth;
        
        user.distributedThisMonth = user.monthlyEntitlement;
        user.lastDistributionDate = new Date();
        await user.save();

        const transaction = await Transaction.create({
            rationCardNumber: user.rationCardNumber,
            beneficiaryName: user.headName,
            quantity: remaining,
            shopId,
            verificationMethod: 'QR'
        });

        res.json({
            message: `Successfully collected ${remaining} kg of ration via QR`,
            quantity: remaining,
            transaction
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get User Dashboard Data
// @route   GET /api/ration/dashboard
// @access  Private
const getDashboardData = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);
        
        const transactions = await Transaction.find({ 
            rationCardNumber: user.rationCardNumber 
        }).sort({ timestamp: -1 }).limit(10);

        res.json({
            user: {
                rationCardNumber: user.rationCardNumber,
                headName: user.headName,
                familyMembers: user.familyMembers,
                monthlyEntitlement: user.monthlyEntitlement,
                distributedThisMonth: user.distributedThisMonth,
                remaining: user.monthlyEntitlement - user.distributedThisMonth
            },
            recentTransactions: transactions
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    collectRationWithOtp,
    collectRationWithQr,
    getDashboardData
};