import React, { useState } from 'react'
import CipLookup from './CipLookup'
import VotingComponent from './VotingComponent'

const Home = () => {
  const [selectedCip, setSelectedCip] = useState(null)

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Cardano Governance Made Simple</h1>
        <p>
          Search for Cardano Improvement Proposals (CIPs), get AI-powered summaries, 
          and vote with your connected wallet. Participate in shaping the future of Cardano.
        </p>
      </div>

      <div className="main-sections">
        <section className="cip-section">
          <h2>Find & Understand CIPs</h2>
          <CipLookup onCipSelect={setSelectedCip} />
        </section>

        <section className="voting-section">
          <h2>Cast Your Vote</h2>
          <VotingComponent cipData={selectedCip} />
        </section>
      </div>

      <div className="info-section">
        <div className="info-grid">
          <div className="info-card">
            <h3>🔍 Search CIPs</h3>
            <p>Find any Cardano Improvement Proposal by number or title</p>
          </div>
          <div className="info-card">
            <h3>🤖 AI Summaries</h3>
            <p>Get plain-language explanations of complex technical proposals</p>
          </div>
          <div className="info-card">
            <h3>🗳️ Vote Easily</h3>
            <p>Cast your vote directly from your connected Cardano wallet</p>
          </div>
          <div className="info-card">
            <h3>🏆 Earn Points</h3>
            <p>Gain points for each vote and climb the governance leaderboard</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home