const PDFDocument = require('pdfkit');
const ExcelJS = require('exceljs');
const Distribution = require('../models/Distribution');
const Shop = require('../models/Shop');
const User = require('../models/User');

// Generate Monthly Distribution Report
const generateMonthlyReport = async (req, res) => {
    try {
        const { month, year, format } = req.query;
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);
        
        const distributions = await Distribution.find({
            distributionDate: { $gte: startDate, $lte: endDate }
        }).populate('shopId');
        
        const summary = {
            totalBeneficiaries: distributions.length,
            totalQuantity: distributions.reduce((sum, d) => sum + d.totalQuantity, 0),
            totalShops: [...new Set(distributions.map(d => d.shopId))].length,
            byCommodity: {
                rice: distributions.reduce((sum, d) => sum + (d.commodities?.rice || 0), 0),
                wheat: distributions.reduce((sum, d) => sum + (d.commodities?.wheat || 0), 0),
                sugar: distributions.reduce((sum, d) => sum + (d.commodities?.sugar || 0), 0)
            }
        };
        
        if (format === 'excel') {
            const workbook = new ExcelJS.Workbook();
            const worksheet = workbook.addWorksheet('Monthly Report');
            
            worksheet.columns = [
                { header: 'Date', key: 'date', width: 15 },
                { header: 'Beneficiary Name', key: 'name', width: 25 },
                { header: 'Ration Card No', key: 'card', width: 20 },
                { header: 'Quantity (kg)', key: 'quantity', width: 15 },
                { header: 'Shop Name', key: 'shop', width: 25 },
                { header: 'Verification Method', key: 'method', width: 18 }
            ];
            
            distributions.forEach(d => {
                worksheet.addRow({
                    date: d.distributionDate.toLocaleDateString(),
                    name: d.beneficiaryName,
                    card: d.rationCardNumber,
                    quantity: d.totalQuantity,
                    shop: d.shopName,
                    method: d.verificationMethod
                });
            });
            
            res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
            res.setHeader('Content-Disposition', `attachment; filename=monthly_report_${month}_${year}.xlsx`);
            await workbook.xlsx.write(res);
            res.end();
        } else {
            // PDF format
            const doc = new PDFDocument();
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=monthly_report_${month}_${year}.pdf`);
            doc.pipe(res);
            
            doc.fontSize(20).text('Annapurna Ration Distribution Report', { align: 'center' });
            doc.moveDown();
            doc.fontSize(14).text(`Month: ${month}/${year}`, { align: 'center' });
            doc.moveDown();
            
            doc.fontSize(12).text('Summary Statistics:');
            doc.text(`Total Beneficiaries Served: ${summary.totalBeneficiaries}`);
            doc.text(`Total Quantity Distributed: ${summary.totalQuantity} kg`);
            doc.text(`Total Shops: ${summary.totalShops}`);
            doc.moveDown();
            
            doc.text('Commodity-wise Distribution:');
            doc.text(`Rice: ${summary.byCommodity.rice} kg`);
            doc.text(`Wheat: ${summary.byCommodity.wheat} kg`);
            doc.text(`Sugar: ${summary.byCommodity.sugar} kg`);
            
            doc.end();
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Generate Shop Performance Report
const getShopPerformance = async (req, res) => {
    try {
        const shops = await Shop.find();
        const performance = [];
        
        for (const shop of shops) {
            const distributions = await Distribution.countDocuments({ shopId: shop.shopId });
            const totalQuantity = await Distribution.aggregate([
                { $match: { shopId: shop.shopId } },
                { $group: { _id: null, total: { $sum: "$totalQuantity" } } }
            ]);
            
            performance.push({
                shopName: shop.shopName,
                shopCode: shop.shopCode,
                totalBeneficiaries: distributions,
                totalDistributed: totalQuantity[0]?.total || 0,
                rating: 4.5,
                lastActive: new Date()
            });
        }
        
        res.json({ success: true, data: performance });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { generateMonthlyReport, getShopPerformance };