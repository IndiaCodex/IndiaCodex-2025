import React, { useState, useEffect } from 'react'
import { Trophy, Vote, Calendar, ExternalLink, Loader } from 'lucide-react'
import axios from 'axios'

const Dashboard = () => {
  const [walletInfo, setWalletInfo] = useState({ connected: false, address: '' })
  const [userData, setUserData] = useState(null)
  const [votingHistory, setVotingHistory] = useState([])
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
    if (walletInfo.address) {
      fetchUserData()
    } else {
      setLoading(false)
    }
  }, [walletInfo.address])

  const fetchUserData = async () => {
    setLoading(true)
    try {
      const [userResponse, historyResponse] = await Promise.all([
        axios.get(`/api/users/${walletInfo.address}`),
        axios.get(`/api/votes/history/${walletInfo.address}`)
      ])

      setUserData(userResponse.data)
      setVotingHistory(historyResponse.data)
    } catch (err) {
      setError('Failed to load dashboard data')
      console.error('Dashboard error:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getVoteColor = (vote) => {
    switch (vote?.toLowerCase()) {
      case 'yes': return 'green'
      case 'no': return 'red'
      case 'abstain': return 'gray'
      default: return 'gray'
    }
  }

  if (!walletInfo.connected) {
    return (
      <div className="dashboard">
        <div className="connect-prompt">
          <Vote size={48} />
          <h2>Connect Your Wallet</h2>
          <p>Please connect your Cardano wallet to view your dashboard</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="dashboard">
        <div className="loading">
          <Loader className="spinning" size={48} />
          <p>Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard">
        <div className="error">
          <p>{error}</p>
          <button onClick={fetchUserData} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Your Governance Dashboard</h1>
        <p>Track your participation in Cardano governance</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <Vote size={24} />
          </div>
          <div className="stat-content">
            <h3>{userData?.totalVotes || 0}</h3>
            <p>Total Votes Cast</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Trophy size={24} />
          </div>
          <div className="stat-content">
            <h3>{userData?.points || 0}</h3>
            <p>Governance Points</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <h3>{userData?.rank || 'N/A'}</h3>
            <p>Leaderboard Rank</p>
          </div>
        </div>
      </div>

      <div className="voting-history">
        <h2>Your Voting History</h2>
        
        {votingHistory.length === 0 ? (
          <div className="no-votes">
            <Vote size={48} />
            <h3>No votes yet</h3>
            <p>Start voting on CIPs to see your history here</p>
          </div>
        ) : (
          <div className="history-list">
            {votingHistory.map((vote, index) => (
              <div key={index} className="history-item">
                <div className="vote-info">
                  <h4>{vote.cipTitle || `CIP-${vote.cipNumber}`}</h4>
                  <p className="vote-meta">
                    <span className={`vote-choice ${getVoteColor(vote.vote)}`}>
                      {vote.vote}
                    </span>
                    <span className="vote-date">
                      {formatDate(vote.timestamp)}
                    </span>
                  </p>
                </div>
                
                <div className="vote-actions">
                  {vote.txHash && (
                    <a
                      href={`https://preview.cardanoscan.io/transaction/${vote.txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tx-link"
                      title="View transaction"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="points-info">
        <h3>Points System</h3>
        <ul>
          <li>Earn 1 point for each vote cast</li>
          <li>Points determine your leaderboard ranking</li>
          <li>Higher participation leads to better governance rewards</li>
        </ul>
      </div>
    </div>
  )
}

export default Dashboard