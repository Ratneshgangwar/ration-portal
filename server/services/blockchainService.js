const Blockchain = require('../blockchain/Blockchain');

// Singleton pattern - single blockchain instance for entire app
let blockchainInstance = null;

function getBlockchain() {
    if (!blockchainInstance) {
        // Try to load from file if exists
        const fs = require('fs');
        const path = require('path');
        const blockchainPath = path.join(__dirname, '../../data/blockchain.json');
        
        if (fs.existsSync(blockchainPath)) {
            const savedChain = JSON.parse(fs.readFileSync(blockchainPath, 'utf8'));
            blockchainInstance = new Blockchain();
            blockchainInstance.chain = savedChain.chain;
        } else {
            blockchainInstance = new Blockchain();
        }
    }
    return blockchainInstance;
}

function saveBlockchain() {
    const fs = require('fs');
    const path = require('path');
    const blockchainPath = path.join(__dirname, '../../data/blockchain.json');
    const dir = path.dirname(blockchainPath);
    
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(blockchainPath, JSON.stringify({ chain: blockchainInstance.chain }, null, 2));
}

// Record ration transaction on blockchain
function recordRationTransaction(transaction) {
    const blockchain = getBlockchain();
    
    const blockData = {
        type: 'RATION_DISTRIBUTION',
        transactionId: transaction.transactionId,
        rationCardNumber: transaction.rationCardNumber,
        beneficiaryName: transaction.beneficiaryName,
        quantity: transaction.quantity,
        shopId: transaction.shopId,
        verificationMethod: transaction.verificationMethod,
        timestamp: transaction.timestamp || new Date().toISOString(),
        previousBalance: transaction.previousBalance,
        newBalance: transaction.newBalance
    };
    
    const newBlock = blockchain.createTransaction(blockData);
    saveBlockchain();
    
    return {
        blockIndex: newBlock.index,
        blockHash: newBlock.hash,
        previousHash: newBlock.previousHash
    };
}

// Get all transactions for a ration card from blockchain
function getRationCardBlockchainHistory(rationCardNumber) {
    const blockchain = getBlockchain();
    return blockchain.getTransactionsByRationCard(rationCardNumber);
}

// Verify blockchain integrity
function verifyBlockchain() {
    const blockchain = getBlockchain();
    return blockchain.isChainValid();
}

// Get blockchain stats
function getBlockchainStats() {
    const blockchain = getBlockchain();
    return {
        totalBlocks: blockchain.chain.length,
        isChainValid: blockchain.isChainValid(),
        difficulty: blockchain.difficulty,
        lastBlock: blockchain.getLatestBlock()
    };
}

module.exports = {
    recordRationTransaction,
    getRationCardBlockchainHistory,
    verifyBlockchain,
    getBlockchainStats,
    getBlockchain
};