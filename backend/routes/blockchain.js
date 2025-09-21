const express = require('express');
const router = express.Router();
const { BlockfrostProvider, MeshWallet } = require('@meshsdk/core');
const { authMiddleware } = require('../middleware/auth');

// Get Cardano provider
const getProvider = () => {
  const blockfrostApiKey = process.env.BLOCKFROST_API_KEY;
  const network = process.env.CARDANO_NETWORK || 'preprod'; // Use preprod testnet
  return new BlockfrostProvider(blockfrostApiKey, network);
};

// Get ADA price (mock for now - in production use a price oracle)
router.get('/price/ada-usd', async (req, res) => {
  try {
    // For hackathon purposes, using a mock price
    // In production, integrate with Charli3 oracle or other Cardano price feeds
    const mockPrice = 0.35; // Mock ADA price in USD
    
    res.json({
      price: mockPrice,
      decimals: 6, // ADA has 6 decimals (lovelace)
      timestamp: Date.now(),
      source: 'mock' // In production, replace with actual oracle
    });
  } catch (error) {
    console.error('Price feed error:', error);
    res.status(500).json({ error: 'Failed to fetch ADA price' });
  }
});

// Get wallet details
router.get('/wallet/info', async (req, res) => {
  try {
    const walletAddress = req.query.address;
    
    if (!walletAddress) {
      return res.status(400).json({ error: 'Wallet address required' });
    }
    
    const provider = getProvider();
    
    // Get wallet UTXOs and balance
    const utxos = await provider.fetchAddressUTxOs(walletAddress);
    
    // Calculate total ADA balance
    let totalLovelace = 0;
    utxos.forEach(utxo => {
      totalLovelace += parseInt(utxo.amount.find(asset => asset.unit === 'lovelace')?.quantity || '0');
    });
    
    res.json({
      address: walletAddress,
      balance: adaBalance,
      utxos: utxos.length,
      network: 'Cardano Preprod Testnet'
    });
  } catch (error) {
    console.error('Wallet info error:', error);
    res.status(500).json({ error: 'Failed to fetch wallet info' });
  }
});

// Get land NFT details from Cardano
router.get('/land/:landId', async (req, res) => {
  try {
    const { landId } = req.params;
    const provider = getProvider();
    
    // In a full implementation, you would:
    // 1. Query the land NFT using the landId (policy ID + asset name)
    // 2. Get metadata from IPFS or on-chain
    // 3. Calculate ownership distribution from UTXOs
    
    // For now, returning mock data structure
    res.json({
      landId,
      policyId: process.env.LAND_POLICY_ID || 'mock_policy_id',
      assetName: `Land${landId}`,
      totalTokens: 1000,
      availableTokens: 750,
      pricePerTokenInADA: 10,
      isActive: true,
      owners: [], // Would be populated from UTXO analysis
      ownershipPercentages: []
    });
  } catch (error) {
    console.error('Cardano land fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch land from Cardano' });
  }
});

// Estimate transaction fee for land tokenization
router.post('/estimate/tokenize', authMiddleware, async (req, res) => {
  try {
    const { metadataHash, totalTokens, pricePerTokenInADA } = req.body;
    
    // In a full implementation, you would:
    // 1. Build the minting transaction
    // 2. Calculate the minimum ADA and fees
    // 3. Return the estimated costs
    
    const estimatedFee = 0.2; // Mock 0.2 ADA fee
    const minADA = 1.5; // Mock minimum ADA for UTXOs
    
    res.json({
      estimatedFee: estimatedFee,
      minADA: minADA,
      totalCost: estimatedFee + minADA,
      currency: 'ADA'
    });
  } catch (error) {
    console.error('Fee estimation error:', error);
    res.status(500).json({ error: 'Failed to estimate transaction fee' });
  }
});

// Get transaction status from Cardano
router.get('/transaction/:hash', async (req, res) => {
  try {
    const { hash } = req.params;
    const provider = getProvider();
    
    // Query transaction from Cardano
    const tx = await provider.fetchTxInfo(hash);
    
    res.json({
      hash: tx.hash,
      block: tx.block,
      slot: tx.slot,
      fees: tx.fees,
      status: tx.confirmations > 0 ? 'confirmed' : 'pending',
      confirmations: tx.confirmations
    });
  } catch (error) {
    console.error('Transaction fetch error:', error);
    res.status(404).json({ error: 'Transaction not found on Cardano' });
  }
});

module.exports = router;
