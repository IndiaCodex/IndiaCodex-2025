import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import WalletConnection from './WalletConnection'
import { Vote, BarChart3, Trophy } from 'lucide-react'

const Header = () => {
  const [connected, setConnected] = useState(false)
  const location = useLocation()

  // Check wallet connection status
  useEffect(() => {
    const checkConnection = () => {
      const walletInfo = window.connectedWallet || { connected: false }
      setConnected(walletInfo.connected)
    }

    // Check initially
    checkConnection()

    // Set up interval to check connection status
    const interval = setInterval(checkConnection, 1000)

    return () => clearInterval(interval)
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Vote className="logo-icon" size={24} />
          <h1>ProposalPal AI</h1>
        </div>

        <nav className="navigation">
          <Link 
            to="/" 
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
          >
            <Vote size={18} />
            <span>Vote</span>
          </Link>
          
          {connected && (
            <>
              <Link 
                to="/dashboard" 
                className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
              >
                <BarChart3 size={18} />
                <span>Dashboard</span>
              </Link>
              
              <Link 
                to="/leaderboard" 
                className={`nav-link ${isActive('/leaderboard') ? 'active' : ''}`}
              >
                <Trophy size={18} />
                <span>Leaderboard</span>
              </Link>
            </>
          )}
        </nav>

        <div className="wallet-section">
          <WalletConnection />
        </div>
      </div>
    </header>
  )
}

export default Header