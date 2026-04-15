const Shop = require('../models/Shop');

// Check low stock and send alerts
const checkLowStock = async () => {
    const shops = await Shop.find();
    const alerts = [];
    
    for (const shop of shops) {
        const lowStockItems = [];
        if (shop.currentStock.rice < 100) lowStockItems.push('Rice');
        if (shop.currentStock.wheat < 100) lowStockItems.push('Wheat');
        if (shop.currentStock.sugar < 50) lowStockItems.push('Sugar');
        
        if (lowStockItems.length > 0) {
            alerts.push({
                shopId: shop.shopId,
                shopName: shop.shopName,
                lowStockItems
            });
        }
    }
    
    return alerts;
};

// Auto reorder request
const requestReordering = async (req, res) => {
    try {
        const { shopId, commodities } = req.body;
        
        // Create reorder request
        const reorderRequest = {
            shopId,
            commodities,
            requestedAt: new Date(),
            status: 'pending'
        };
        
        // Notify officer
        // Send notification to concerned officer
        
        res.json({ success: true, message: 'Reordering request sent', data: reorderRequest });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { checkLowStock, requestReordering };