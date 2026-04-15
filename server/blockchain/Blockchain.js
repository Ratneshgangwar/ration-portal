const Block = require('./Block');

class Blockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 4;
        this.pendingTransactions = [];
        this.miningReward = 100;
    }

    createGenesisBlock() {
        return new Block(0, Date.now(), { type: 'GENESIS', data: 'Annapurna Ration Blockchain Started' }, '0');
    }

    getLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addBlock(newBlock) {
        newBlock.previousHash = this.getLatestBlock().hash;
        newBlock.mineBlock(this.difficulty);
        this.chain.push(newBlock);
    }

    createTransaction(transactionData) {
        const newBlock = new Block(
            this.chain.length,
            Date.now(),
            transactionData,
            this.getLatestBlock().hash
        );
        this.addBlock(newBlock);
        return newBlock;
    }

    getTransactionsByRationCard(rationCardNumber) {
        const transactions = [];
        for (const block of this.chain) {
            if (block.data.rationCardNumber === rationCardNumber || 
                block.data.type === 'GENESIS') {
                transactions.push({
                    blockIndex: block.index,
                    timestamp: block.timestamp,
                    data: block.data,
                    hash: block.hash,
                    previousHash: block.previousHash
                });
            }
        }
        return transactions;
    }

    getAllTransactions() {
        const transactions = [];
        for (const block of this.chain) {
            if (block.data.type !== 'GENESIS') {
                transactions.push({
                    blockIndex: block.index,
                    timestamp: block.timestamp,
                    data: block.data,
                    hash: block.hash
                });
            }
        }
        return transactions;
    }

    isChainValid() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];

            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }

            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true;
    }
}

module.exports = Blockchain;