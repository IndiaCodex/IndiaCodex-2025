# AcreMint - Cardano Real Estate Tokenization Platform

**Team Name:** CardaMint  
**Blockchain:** Cardano Preprod Testnet  
**Integrations:** MeshJS, Begin Wallet, Aiken Smart Contracts

## 🚀 Overview

AcreMint is a revolutionary decentralized real estate platform built on Cardano that enables fractional ownership of land through native token representation. Property owners can mint Cardano native tokens representing portions of their land, and investors can purchase fractional ownership using ADA.

## 🏗️ Architecture

```
AcreMint/
├── frontend/           # Next.js + TailwindCSS + MeshJS UI
├── backend/            # Node.js + Express + MongoDB API
├── smart-contracts/    # Aiken smart contracts for Cardano
│   └── aiken/         # Plutus validators and minting policies
├── scripts/           # Deployment and interaction scripts
└── README.md          # Documentation
```

## ✨ Features

- **Cardano Native Tokens**: Land represented as native Cardano tokens
- **Fractional Ownership**: Divisible property shares for any budget
- **Begin Wallet Integration**: Seamless wallet connection with Begin Wallet
- **MeshJS Integration**: Full-stack Cardano development toolkit
- **Plutus Smart Contracts**: Secure, auditable contracts written in Aiken
- **IPFS Integration**: Decentralized document storage via Pinata
- **Sustainable Blockchain**: Powered by Cardano's energy-efficient PoS
- **UTXO Model**: Transparent ownership tracking via Cardano's UTXO system

## 🛠️ Tech Stack

- **Smart Contracts**: Aiken (Plutus), Cardano native tokens
- **Blockchain**: Cardano Preprod Testnet  
- **Backend**: Node.js, Express, MongoDB, MeshJS Core
- **Frontend**: Next.js, TailwindCSS, MeshJS React
- **Wallet**: Begin Wallet (primary), supports all Cardano wallets
- **Storage**: IPFS/Pinata for documents
- **Development**: MeshJS, Blockfrost API

## 📋 Prerequisites

- Node.js v18+ and npm
- MongoDB (local or cloud)
- Begin Wallet or any Cardano wallet
- Cardano Preprod testnet ADA (get from [faucet](https://docs.cardano.org/cardano-testnet/tools/faucet/))
- Blockfrost API key (free tier available)
## 🔧 Installation

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/AcreMint.git
cd AcreMint
```

### 2. Smart Contracts Setup (Aiken)

```bash
cd smart-contracts/aiken
npm install

# Install Aiken (if not already installed)
curl -sSf https://install.aiken-lang.org | bash

# Build contracts
aiken build
aiken blueprint apply -o plutus.json
```

### 3. Backend Setup

```bash
cd ../../backend
npm install
cp .env.example .env
# Edit .env with your Cardano configuration
npm run dev
```

### 4. Frontend Setup

```bash
cd ../frontend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

## 🔑 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/acremint
JWT_SECRET=your_jwt_secret
BLOCKFROST_API_KEY=your_blockfrost_api_key
CARDANO_NETWORK=preprod
LAND_POLICY_ID=your_minted_policy_id
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_API_KEY=your_pinata_secret_key
```

### Frontend (.env)
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_BLOCKFROST_API_KEY=your_blockfrost_api_key
NEXT_PUBLIC_CARDANO_NETWORK=preprod
```

## 📱 Wallet Setup

### Begin Wallet (Recommended)
1. Install Begin Wallet from [https://begin.is/](https://begin.is/)
2. Create a new wallet or import existing
3. Switch to Preprod testnet
## 📝 Smart Contract Operations

### Aiken Validators (land_tokenization.ak)

- **Land Tokenization**: Mint Cardano native tokens representing land shares
- **Share Purchase**: Buy fractional ownership with ADA payments
- **Ownership Transfer**: Transfer shares between Cardano addresses
- **Price Updates**: Update share pricing (owner only)
- **Land Management**: Activate/deactivate land listings

### UTXO-Based Operations
- Each property represented by UTXOs at script addresses
- Native token minting policies for fractional shares
- Datum-based metadata storage for property information

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/connect-wallet` - Connect Cardano wallet

### Lands
- `GET /api/lands` - Get all tokenized properties
- `GET /api/lands/:id` - Get specific property details
- `POST /api/lands` - Create property listing (protected)
- `POST /api/lands/:id/tokenize` - Tokenize property with Aiken (protected)

### IPFS
- `POST /api/ipfs/upload` - Upload property documents to IPFS
- `POST /api/ipfs/upload-json` - Upload property metadata to IPFS

### Cardano Blockchain
- `GET /api/blockchain/price/ada-usd` - Get ADA price (mock/oracle)
- `GET /api/blockchain/wallet/info?address=` - Get wallet UTXO info
- `GET /api/blockchain/land/:landId` - Get on-chain property data
- `GET /api/blockchain/transaction/:hash` - Get Cardano transaction status
- `POST /api/blockchain/estimate/tokenize` - Estimate transaction fees

## 🎮 Demo Flow

1. **Property Owner Registration**
   - Connect Begin Wallet (or any Cardano wallet)
   - Register as property owner
   - Navigate to owner dashboard

2. **Land Tokenization**
   - Upload property documents to IPFS
   - Set total shares and price per share in ADA
   - Deploy Aiken smart contract
   - Mint Cardano native tokens

3. **Investor Purchase**
   - Browse available tokenized properties
   - View real-time ADA pricing
   - Purchase fractional ownership tokens
   - Transactions secured by Plutus validators

4. **Ownership Management**
   - View ownership distribution via UTXO queries
   - Trade property tokens on Cardano DEXs
   - Track all transactions on Cardano explorer
   - Receive property appreciation benefits

## 🔍 Chainlink Integration Details

### Price Feeds (AVAX/USD)
- Address: `0x5498BB86BC934c8D34FDA08E81D444153d0D06aD`
- Network: Avalanche Fuji
- Decimals: 8

### VRF (Randomness)
- Coordinator: `0x2eD832Ba664535e5886b75D64C46EB9a228C2610`
- Key Hash: `0x354d2f95da55398f44b7cff77da56283d9c6c829a4bdf1bbcaf2ad6a4d081f61`

### Automation (Keepers)
- Automated rent distribution every 30 days
- Fair allocation of competitive purchases

## 🧪 Testing

### Smart Contracts
```bash
cd smart-contracts
npx hardhat test
```

### Backend
```bash
cd backend
npm test
```

### Frontend
```bash
cd frontend
npm test
```

## 📊 Contract Verification

## 🚀 Quick Start Scripts

### PowerShell Scripts (Windows)
```powershell
# Start full application
./run-project.ps1

# Start backend only  
./start-backend.ps1
```

### Manual Setup
```bash
# Terminal 1: Backend
cd backend && npm run dev

# Terminal 2: Frontend  
cd frontend && npm run dev
```

## 🚢 Deployment Checklist

- [ ] Set up MongoDB database
- [ ] Configure Blockfrost API keys
- [ ] Set up Aiken development environment
- [ ] Build and deploy Plutus scripts to Preprod
- [ ] Update .env files with policy IDs
- [ ] Start backend server
- [ ] Build and deploy frontend
- [ ] Test end-to-end flow with Begin Wallet
- [ ] Verify on Cardano Explorer

## 📱 Frontend Pages

1. **Landing Page** - AcreMint platform introduction
2. **Marketplace** - Browse tokenized properties
3. **Dashboard** - Manage property listings and investments
4. **Property Details** - View specific property information
5. **My Portfolio** - Track owned property tokens
6. **Admin Panel** - Platform administration

## 🔐 Security Considerations

- Plutus smart contracts with formal verification
- JWT authentication for API
- Input validation on all endpoints
- Secure Begin Wallet integration
- HTTPS and CSP headers in production
- UTXO-based transaction model prevents double-spending

## 🌍 Cardano Advantages

- **Energy Efficient**: 99% less energy than proof-of-work blockchains
- **Sustainable**: Built with peer-reviewed research and formal methods
- **Scalable**: Hydra state channels for high throughput
- **Interoperable**: Built for multi-chain future
- **Governance**: On-chain voting and treasury system

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/cardano-enhancement`)
3. Commit changes (`git commit -m 'Add Cardano feature'`)
4. Push to branch (`git push origin feature/cardano-enhancement`)
5. Open Pull Request

## 📄 License

MIT License

## 👥 Team Web 4.0

Built for Cardano Hackathon 2025

## 🆘 Support

For issues or questions:
- Open an issue on GitHub
- Join Cardano Developer Discord
- Contact the team

## 🔮 Future Enhancements

- [ ] Integration with Project Catalyst for funding
- [ ] Multi-signature property ownership
- [ ] Property management DAOs
- [ ] Legal document verification via Atala PRISM
- [ ] Mobile app with Begin Wallet SDK
- [ ] Cardano DEX integration for token trading
- [ ] Oracles for real-time property valuations
- [ ] Cross-chain bridges to other blockchains

---

**Built on Cardano 💜 | Powered by Begin Wallet | Smart Contracts in Aiken**

**Note**: This is a hackathon project. Ensure proper auditing before mainnet deployment.
