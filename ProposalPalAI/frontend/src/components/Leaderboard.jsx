import React, { useState, useEffect } from 'react'
import { Trophy, Medal, Award, Users, Loader, RefreshCw } from 'lucide-react'
import axios from 'axios'

const Leaderboard = () => {
  const [walletInfo, setWalletInfo] = useState({ connected: false, address: '' })
  const [leaderboard, setLeaderboard] = useState([])
  const [userRank, setUserRank] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Check wallet connection
  useEffect(() => {
    const checkWallet = () => {
      const connectedWallet = window.connectedWallet || { connected: false, address: '' }
      setWalletInfo(connectedWallet)
    }

    checkWallet()
    const interval = setInterval(checkWallet, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    setLoading(true)
    setError('')
    
    try {
      const response = await axios.get('/api/leaderboard')
      setLeaderboard(response.data.leaderboard)
      
      if (walletInfo.address) {
        const userEntry = response.data.leaderboard.find(
          entry => entry.walletAddress === walletInfo.address
        )
        setUserRank(userEntry?.rank || null)
      }
    } catch (err) {
      setError('Failed to load leaderboard')
      console.error('Leaderboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatAddress = (addr) => {
    if (!addr) return ''
    return `${addr.slice(0, 8)}...${addr.slice(-8)}`
  }

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1:
        return <Trophy className="rank-icon gold" size={20} />
      case 2:
        return <Medal className="rank-icon silver" size={20} />
      case 3:
        return <Award className="rank-icon bronze" size={20} />
      default:
        return <span className="rank-number">#{rank}</span>
    }
  }

  const getRankClass = (rank) => {
    if (rank <= 3) return `top-${rank}`
    return ''
  }

  const isCurrentUser = (walletAddress) => {
    return walletInfo.address && walletAddress === walletInfo.address
  }

  if (loading) {
    return (
      <div className="leaderboard">
        <div className="loading">
          <Loader className="spinning" size={48} />
          <p>Loading leaderboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <div className="header-content">
          <Users size={32} />
          <h1>Governance Leaderboard</h1>
          <p>Top participants in Cardano governance voting</p>
        </div>
        
        <button 
          onClick={fetchLeaderboard}
          className="refresh-btn"
          disabled={loading}
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={fetchLeaderboard} className="retry-btn">
            Try Again
          </button>
        </div>
      )}

      {walletInfo.address && userRank && (
        <div className="user-rank-card">
          <h3>Your Ranking</h3>
          <div className="user-rank">
            {getRankIcon(userRank)}
            <span>You are ranked #{userRank}</span>
          </div>
        </div>
      )}

      {leaderboard.length === 0 ? (
        <div className="no-data">
          <Users size={48} />
          <h3>No voters yet</h3>
          <p>Be the first to participate in governance voting!</p>
        </div>
      ) : (
        <div className="leaderboard-list">
          <div className="list-header">
            <span>Rank</span>
            <span>Voter</span>
            <span>Votes</span>
            <span>Points</span>
          </div>
          
          {leaderboard.map((entry, index) => (
            <div 
              key={entry.walletAddress} 
              className={`leaderboard-item ${getRankClass(entry.rank)} ${
                isCurrentUser(entry.walletAddress) ? 'current-user' : ''
              }`}
            >
              <div className="rank">
                {getRankIcon(entry.rank)}
              </div>
              
              <div className="voter-info">
                <span className="address">
                  {formatAddress(entry.walletAddress)}
                </span>
                {isCurrentUser(entry.walletAddress) && (
                  <span className="you-badge">You</span>
                )}
              </div>
              
              <div className="votes">
                {entry.totalVotes}
              </div>
              
              <div className="points">
                {entry.points}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="leaderboard-info">
        <h3>How Rankings Work</h3>
        <ul>
          <li>🗳️ Cast votes on CIPs to earn points</li>
          <li>📊 Each vote earns you 1 point</li>
          <li>🏆 Rankings are based on total points earned</li>
          <li>⚡ Leaderboard updates in real-time</li>
        </ul>
      </div>
    </div>
  )
}

export default Leaderboard