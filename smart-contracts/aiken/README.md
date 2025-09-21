# Cardano Land Tokenization Smart Contracts

This directory contains the Aiken smart contracts for the AcreMint land tokenization platform on Cardano.

## Contract Overview

### land_tokenization.ak
Main validator contract that handles:
- **Land Tokenization**: Convert real estate into divisible NFT shares
- **Share Trading**: Buy and sell fractional ownership
- **Ownership Transfers**: Transfer shares between users
- **Price Management**: Update share prices
- **Land Management**: Activate/deactivate land listings

## Key Features

### UTXO-Based Ownership
Unlike Ethereum's account model, Cardano uses UTXOs to represent ownership:
- Each land parcel is represented by a UTXO at the script address
- Land metadata and ownership info stored in the datum
- Share purchases create new UTXOs with updated ownership

### Native Token Integration
- Land shares represented as Cardano native tokens
- Each land parcel has its own token policy
- Fractional ownership through divisible tokens

### Datum Structure
```
LandDatum {
  owner: ByteArray,           // Land owner's public key hash
  land_id: Int,              // Unique identifier
  total_shares: Int,         // Total divisible shares
  price_per_share: Int,      // Price in lovelace (ADA)
  metadata_hash: ByteArray,  // IPFS hash for documents
  is_active: Bool,           // Available for purchase
}
```

### Redeemer Operations
- **BuyShares**: Purchase fractional ownership
- **TransferShares**: Transfer between users  
- **UpdatePrice**: Change share pricing
- **DeactivateLand**: Remove from marketplace

## Development Setup

1. Install Aiken:
```bash
# Install Aiken
curl -sSf https://install.aiken-lang.org | bash
```

2. Build contracts:
```bash
cd smart-contracts/aiken
aiken build
```

3. Generate plutus scripts:
```bash
aiken blueprint apply -o plutus.json
```

## Testing

```bash
# Run contract tests
aiken check

# Test specific scenarios
aiken test --match "buy_shares"
```

## Deployment

The contracts will be deployed to Cardano Preprod testnet for the hackathon.

For mainnet deployment:
1. Audit the contracts thoroughly
2. Update network configuration
3. Deploy using MeshJS or cardano-cli

## Integration with Frontend

The frontend uses MeshJS to interact with these contracts:
- Build transactions for share purchases
- Query UTXO state for ownership data
- Handle Begin Wallet integration

## Security Considerations

- All share purchases require proper payment validation
- Owner signatures required for price updates and deactivation
- UTXO validation ensures state consistency
- Native token minting controlled by policy scripts

## Future Enhancements

- Multi-signature ownership for corporate lands
- Rent distribution automation
- Integration with Cardano oracles for price feeds
- Governance token for platform decisions