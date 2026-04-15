const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, authorize('shop_keeper'), (req, res) => {
    res.json({ 
        success: true, 
        shop: {
            name: req.user.name,
            shopId: req.user.shopId,
            shopName: req.user.shopName
        },
        stats: {
            todayDistributions: 0,
            totalBeneficiariesServed: 0
        }
    });
});

router.get('/beneficiary/:rationCardNumber', protect, authorize('shop_keeper'), (req, res) => {
    res.json({
        success: true,
        data: {
            name: 'Demo Beneficiary',
            rationCardNumber: req.params.rationCardNumber,
            familyMembers: 4,
            monthlyEntitlement: 35
        }
    });
});

router.post('/distribute', protect, authorize('shop_keeper'), (req, res) => {
    res.json({
        success: true,
        message: 'Ration distributed successfully'
    });
});

module.exports = router;