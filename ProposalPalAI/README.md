# Email: harish@gaianet.ai

# Team Name: ProposalPalAI
## ProposalPal AI - Cardano Governance App

A React-based application that simplifies Cardano governance participation through AI-powered CIP summaries and seamless wallet voting, powered by Gaia Node for intelligent proposal analysis.

## Screenshots

![Screenshot 1](sc-1.png)
![Screenshot 1](sc-2.png)
![Screenshot 1](sc-3.png)
![Screenshot 1](sc-4.png)
![Screenshot 1](sc-5.png)
![Screenshot 1](sc-6.png)
![Screenshot 1](sc-7.png)

[presentation](presentation.pdf)

[Gaia Node URL](https://0x06ada16590b6be57906873e949132438af583e4b.gaia.domains/)

## 🌟 Features

### Core Functionality
- **🔗 Wallet Connection**: Native Cardano wallet extension APIs supporting multiple wallets (Nami, Yoroi, Eternl, Flint, Gero)
- **🔍 CIP Lookup**: Search and discover Cardano Improvement Proposals by number
- **🤖 AI Summaries**: Get plain-language explanations of technical CIPs powered by Gaia Node API
- **🗳️ Governance Voting**: Cast votes (Yes/No/Abstain) with CIP-674 metadata standard
- **🏆 Gamification**: Earn points for participation and compete on the governance leaderboard
- **📊 Dashboard**: Track your voting history, points, and governance participation

### Technical Features
- **⚡ React + Vite**: Fast development with hot reload and optimized builds
- **🤖 Gaia Node Integration**: AI-powered CIP summaries using Qwen3-4B model
- **🔗 Native Wallet APIs**: Direct integration with Cardano wallet extensions for optimal compatibility
- **🗄️ SQLite Database**: Lightweight data persistence for votes and user statistics
- **🚀 Express.js API**: RESTful backend with comprehensive error handling
- **📱 Responsive Design**: Clean, minimalist UI that works on all devices
- **🔒 Vote Prevention**: Database-based prevention of double voting per CIP

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- One or more Cardano wallet extensions (Nami, Yoroi, Eternl, Flint, Gero)
- Cardano testnet ADA for transaction fees (voting is simulated for demo)

### Installation

1. **Clone and Install Dependencies**
   ```bash
   git clone <repository-url>
   cd proposalpal-ai
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Configure Environment**
   ```bash
   # Backend environment is pre-configured with Gaia Node
   # No additional setup required for development
   ```

3. **Start the Development Servers**
   ```bash
   # Start both frontend and backend concurrently
   npm run dev
   
   # Or start individually:
   npm run dev:frontend  # Frontend on http://localhost:3000
   npm run dev:backend   # Backend on http://localhost:5001
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5001
   - Health Check: http://localhost:5001/health

## 🏗️ Project Structure

```
proposalpal-ai/
├── frontend/                 # React application (Vite)
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── WalletConnection.jsx
│   │   │   ├── CipLookup.jsx
│   │   │   ├── VotingComponent.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── Leaderboard.jsx
│   │   ├── styles/          # CSS styles
│   │   └── App.jsx          # Main app component
│   ├── vite.config.js       # Vite configuration
│   └── package.json
├── backend/                  # Express.js API server
│   ├── src/
│   │   ├── routes/          # API route handlers
│   │   │   ├── cip.js       # CIP and AI summary endpoints
│   │   │   ├── votes.js     # Voting endpoints
│   │   │   ├── users.js     # User management
│   │   │   └── leaderboard.js
│   │   ├── models/          # Database models
│   │   │   └── database.js  # SQLite setup and helpers
│   │   └── middleware/      # Express middleware
│   ├── data/                # SQLite database storage
│   ├── .env                 # Environment configuration
│   ├── server.js            # Main server file
│   └── package.json
└── package.json             # Root package.json with scripts
```

## 🔧 Configuration

### Backend Environment
The backend comes pre-configured with Gaia Node integration in `backend/.env`:

```env
# Server Configuration
PORT=5001
NODE_ENV=development
FRONTEND_URL=http://localhost:3001

# AI Service Configuration - Gaia Node (OpenAI-compatible)
GAIA_ENDPOINT=https://0x06ada16590b6be57906873e949132438af583e4b.gaia.domains/v1/chat/completions
GAIA_API_KEY=gaia
OPENAI_ENDPOINT=https://api.openai.com/v1/chat/completions
OPENAI_API_KEY=your_openai_api_key_here
AI_MODEL=gpt-3.5-turbo

# Security Configuration
JWT_SECRET=demo_jwt_secret_change_in_production
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Cardano Network Configuration
CARDANO_NETWORK=testnet

# Logging
LOG_LEVEL=info
```

### Frontend Configuration
The frontend uses Vite with optimized configuration for Cardano development:
- Proxy configuration for backend API calls
- Polyfills for Node.js modules (buffer, stream, util)
- Sourcemap suppression for cleaner development experience

## 📚 API Documentation

### CIP Endpoints
- `POST /api/cip/summary` - Get AI-powered summary for a CIP
- `GET /api/cip/list` - List available CIPs for demo

### Vote Endpoints
- `GET /api/votes/check` - Check if user voted on specific CIP
- `POST /api/votes/submit` - Submit a governance vote
- `GET /api/votes/history/:address` - Get user voting history
- `GET /api/votes/stats` - Get overall voting statistics

### User Endpoints
- `GET /api/users/:address` - Get user profile and points
- `POST /api/users` - Create or update user profile

### Leaderboard Endpoints
- `GET /api/leaderboard` - Get governance participation leaderboard
- `GET /api/leaderboard/user/:address` - Get user rank and stats

## 🎮 How to Use

### 1. Connect Your Cardano Wallet
1. Install any supported Cardano wallet extension (Nami, Yoroi, Eternl, Flint, or Gero)
2. Click on your preferred wallet from the available options
3. Approve the connection in your wallet extension
4. Your wallet address will be displayed (e.g., "addr1v8xy...z9w3")

### 2. Explore CIPs with AI Summaries
1. Enter a CIP number in the search box (try "CIP-1", "CIP-30", "CIP-25", or "CIP-68")
2. Click "Get Summary" to fetch CIP details
3. Read the AI-generated plain-language summary powered by Gaia Node
4. Review the CIP status, category, and GitHub link

### 3. Cast Governance Votes
1. With a CIP loaded and wallet connected, scroll to the voting section
2. Choose your vote: Yes, No, or Abstain
3. Confirm the transaction in your wallet (demo mode simulates transactions)
4. Your vote is recorded with CIP-674 governance metadata
5. Earn 1 point for each vote cast

### 4. Track Your Governance Participation
1. Visit the Dashboard to see your voting history
2. Check your total points and governance rank
3. View the Leaderboard to see top community participants
4. Monitor your contribution to Cardano governance

## 🤖 AI Integration

### Gaia Node API
ProposalPal AI uses Gaia Node for intelligent CIP summaries:
- **Model**: Qwen3-4B-Q5_K_M (automatically selected)
- **Endpoint**: OpenAI-compatible API
- **Features**: Natural language explanations of technical proposals
- **Fallback**: Pre-written summaries if API is unavailable

### Example AI Summary
> "CIP-25, 'NFT Metadata Standard,' is a proposal that defines a standardized way to include metadata with Non-Fungible Tokens (NFTs). This metadata can include information such as the name, description, image URL, and other attributes of the NFT. The goal of CIP-25 is to ensure consistency and interoperability across different blockchain platforms, making it easier for developers and users to work with NFTs by providing a common format for their data."

## 🧪 Testing

### Manual Testing Checklist

#### Wallet Connection
- [ ] Yoroi wallet connection and disconnection
- [ ] Wallet address display and formatting
- [ ] Network detection (testnet recommended)

#### CIP Lookup and AI Summaries
- [ ] Search for valid CIPs (CIP-1, CIP-30, CIP-25, CIP-68)
- [ ] Verify AI summary generation via Gaia Node
- [ ] Test invalid CIP numbers (should show "not found")
- [ ] Check fallback summaries when API is unavailable

#### Governance Voting
- [ ] Cast votes on different CIPs
- [ ] Verify double-voting prevention
- [ ] Test all vote types (Yes/No/Abstain)
- [ ] Check transaction simulation and recording

#### Dashboard & Leaderboard
- [ ] Verify voting history display
- [ ] Check points calculation (1 point per vote)
- [ ] Test leaderboard ranking and sorting
- [ ] Verify responsive design on mobile devices

## 🔐 Security Features

### Current Implementation
- Rate limiting on API endpoints (100 requests per 15 minutes)
- Input validation with Joi schema validation
- CORS protection for cross-origin requests
- Helmet.js security headers
- SQL injection prevention with parameterized queries
- Vote integrity through database constraints

### Production Recommendations
- [ ] Implement proper user authentication
- [ ] Add HTTPS termination
- [ ] Set up database backups and monitoring
- [ ] Implement comprehensive audit logging
- [ ] Add API key management for AI services
- [ ] Use environment-specific configurations

## 🚀 Deployment

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy 'dist' folder to your hosting provider (Vercel, Netlify, etc.)
```

### Backend Deployment
```bash
cd backend
# Set production environment variables
# Configure Gaia Node API access
npm start
```

### Environment Variables for Production
```env
NODE_ENV=production
PORT=5001
FRONTEND_URL=https://your-frontend-domain.com
GAIA_ENDPOINT=https://your-gaia-node-endpoint.com/v1/chat/completions
GAIA_API_KEY=your_production_api_key
JWT_SECRET=your_secure_jwt_secret
```

## 🛠️ Development

### Adding New CIPs
1. Update the `mockCipData` object in `backend/src/routes/cip.js`
2. Add CIP metadata (title, status, category, link)
3. Test AI summary generation with Gaia Node
4. Add fallback summary for offline scenarios

### Customizing AI Prompts
Modify the prompt in `generateAISummary` function:
```javascript
content: `Explain CIP-${cipData.number.replace('CIP-', '')} "${cipData.title}" briefly.`
```

### Database Schema Updates
1. Modify table schemas in `backend/src/models/database.js`
2. Add migration scripts for production deployments
3. Update corresponding API endpoints
4. Test with existing data

## 🔧 Troubleshooting

### Common Issues

#### Wallet Connection Issues
- **Problem**: Yoroi wallet not connecting
- **Solution**: Ensure Yoroi extension is installed, unlocked, and set to testnet

#### AI Summary Errors
- **Problem**: "AI Summary Error: Error" message
- **Solution**: Check backend logs, verify Gaia Node endpoint accessibility

#### Transaction Failures
- **Problem**: Voting transaction fails
- **Solution**: Ensure testnet ADA balance, check wallet network settings

#### Backend API Errors
- **Problem**: Backend not responding on port 5001
- **Solution**: Check if backend server is running, verify environment variables

#### Database Issues
- **Problem**: SQLite database errors
- **Solution**: Delete `backend/data/proposalpal.db` to reset, restart backend

### Debug Mode
```bash
# Enable detailed logging
cd backend && LOG_LEVEL=debug npm run dev

# Check API endpoints
curl http://localhost:5001/health
curl -X POST http://localhost:5001/api/cip/summary -H "Content-Type: application/json" -d '{"cipNumber":"CIP-1"}'
```

## 🚧 Future Enhancements

### Planned Features
- [ ] Integration with real Cardano CIP repository
- [ ] Advanced search and filtering capabilities
- [ ] Real-time notifications for new CIPs
- [ ] Community discussions and comments
- [ ] Integration with Project Catalyst voting
- [ ] Multi-wallet support (Nami, Eternl, Flint)
- [ ] Mobile-responsive enhancements

### Technical Improvements
- [ ] Unit and integration testing suite
- [ ] Performance optimization and caching
- [ ] Real-time updates with WebSockets
- [ ] Advanced analytics and metrics
- [ ] Automated deployment pipelines
- [ ] Monitoring and alerting system

## 📊 Metrics and Analytics

### Key Performance Indicators
- Total governance votes cast
- Unique active wallet addresses
- Average votes per user
- CIP engagement rates
- AI summary generation success rate

### Current Demo Data
- **Available CIPs**: 4 (CIP-1, CIP-30, CIP-25, CIP-68)
- **Supported Wallets**: Nami, Yoroi, Eternl, Flint, Gero (via native Cardano wallet APIs)
- **AI Model**: Qwen3-4B-Q5_K_M via Gaia Node
- **Vote Types**: Yes/No/Abstain with CIP-674 metadata

---

**Built with ❤️ for the Cardano community**

*Empowering informed governance participation through AI-powered proposal summaries*
