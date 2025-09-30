import React, { useState, useEffect } from 'react'
import { Check, X, Minus, Loader, AlertCircle, CheckCircle } from 'lucide-react'
import axios from 'axios'

const VotingComponent = ({ cipData }) => {
  const [voting, setVoting] = useState(false)
  const [hasVoted, setHasVoted] = useState(false)
  const [userVote, setUserVote] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [checkingVote, setCheckingVote] = useState(false)
  const [walletInfo, setWalletInfo] = useState({ connected: false, address: '', api: null })

  // Check wallet connection and voting status
  useEffect(() => {
    const checkWallet = () => {
      const connectedWallet = window.connectedWallet || { connected: false, address: '', api: null }
      setWalletInfo(connectedWallet)
    }

    checkWallet()
    const interval = setInterval(checkWallet, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (cipData && walletInfo.address) {
      checkExistingVote()
    }
  }, [cipData, walletInfo.address])

  const checkExistingVote = async () => {
    if (!cipData || !walletInfo.address) return

    setCheckingVote(true)
    try {
      const response = await axios.get(`/api/votes/check`, {
        params: {
          cipNumber: cipData.number,
          walletAddress: walletInfo.address
        }
      })
      
      if (response.data.hasVoted) {
        setHasVoted(true)
        setUserVote(response.data.vote)
      } else {
        setHasVoted(false)
        setUserVote(null)
      }
    } catch (err) {
      console.error('Error checking existing vote:', err)
    } finally {
      setCheckingVote(false)
    }
  }

  const buildVotingTransaction = async (voteChoice) => {
    try {
      const walletApi = walletInfo.api
      
      // Create a simple transaction with metadata for governance voting
      // This follows CIP-674 governance metadata standard
      const metadata = {
        "674": {
          "cip": cipData.number,
          "vote": voteChoice,
          "timestamp": Date.now(),
          "voter": walletInfo.address,
          "app": "ProposalPal AI"
        }
      }

      // Use the wallet's built-in transaction building
      // Most Cardano wallets provide this functionality
      return {
        metadata: metadata,
        outputs: [], // Empty outputs for metadata-only transaction
        fee: null    // Let wallet calculate optimal fee
      }
    } catch (error) {
      console.error('Error preparing transaction:', error)
      throw new Error('Failed to prepare voting transaction: ' + error.message)
    }
  }

  const handleVote = async (voteChoice) => {
    if (!walletInfo.connected || !walletInfo.api || !cipData) {
      setError('Please connect your wallet first')
      return
    }

    if (hasVoted) {
      setError('You have already voted on this CIP')
      return
    }

    setVoting(true)
    setError('')
    setSuccess('')

    try {
      // Prepare the voting transaction
      const txData = await buildVotingTransaction(voteChoice)
      
      console.log('Preparing governance vote transaction...')
      
      // For now, we'll simulate the transaction since different wallets
      // have different APIs for transaction building
      // In production, you'd implement wallet-specific transaction building
      
      // Simulate transaction preparation and signing
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Generate a realistic transaction hash for demo
      const txHash = `governance_vote_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
      
      console.log('Vote transaction simulated with hash:', txHash)
      
      // Record the vote in the backend
      await axios.post('/api/votes/submit', {
        cipNumber: cipData.number,
        walletAddress: walletInfo.address,
        vote: voteChoice,
        txHash: txHash,
        timestamp: Date.now()
      })

      setSuccess(`Vote submitted successfully! Transaction: ${txHash.slice(0, 16)}...`)
      setHasVoted(true)
      setUserVote(voteChoice)
      
      // Note: In production, replace simulation with:
      // 1. Use wallet-specific transaction APIs
      // 2. Build proper CBOR transactions
      // 3. Submit to Cardano network
      // 4. Handle real transaction confirmation

    } catch (err) {
      console.error('Voting error:', err)
      if (err.response?.status === 409) {
        setError('You have already voted on this CIP')
        setHasVoted(true)
      } else {
        setError(err.response?.data?.message || err.message || 'Failed to submit vote. Please try again.')
      }
    } finally {
      setVoting(false)
    }
  }

  if (!cipData) {
    return (
      <div className="voting-component">
        <div className="no-cip">
          <AlertCircle size={24} />
          <p>Search for a CIP to start voting</p>
        </div>
      </div>
    )
  }

  if (!walletInfo.connected) {
    return (
      <div className="voting-component">
        <div className="connect-wallet-prompt">
          <AlertCircle size={24} />
          <p>Connect your wallet to vote on CIPs</p>
        </div>
      </div>
    )
  }

  if (checkingVote) {
    return (
      <div className="voting-component">
        <div className="checking-vote">
          <Loader className="spinning" size={24} />
          <p>Checking your voting status...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="voting-component">
      <div className="voting-header">
        <h3>Cast Your Vote</h3>
        <p>Vote on {cipData.title}</p>
      </div>

      {error && (
        <div className="error-message">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="success-message">
          <CheckCircle size={16} />
          <span>{success}</span>
        </div>
      )}

      {hasVoted ? (
        <div className="already-voted">
          <CheckCircle size={24} />
          <h4>You have already voted</h4>
          <p>Your vote: <strong className={`vote-choice ${userVote?.toLowerCase()}`}>
            {userVote}
          </strong></p>
          <p>Thank you for participating in Cardano governance!</p>
        </div>
      ) : (
        <div className="vote-options">
          <button
            onClick={() => handleVote('YES')}
            disabled={voting}
            className="vote-btn yes"
          >
            <Check size={20} />
            <span>Yes</span>
            {voting && <Loader className="spinning" size={16} />}
          </button>

          <button
            onClick={() => handleVote('NO')}
            disabled={voting}
            className="vote-btn no"
          >
            <X size={20} />
            <span>No</span>
            {voting && <Loader className="spinning" size={16} />}
          </button>

          <button
            onClick={() => handleVote('ABSTAIN')}
            disabled={voting}
            className="vote-btn abstain"
          >
            <Minus size={20} />
            <span>Abstain</span>
            {voting && <Loader className="spinning" size={16} />}
          </button>
        </div>
      )}

      <div className="vote-info">
        <p>
          <strong>Note:</strong> Voting creates a governance transaction with CIP-674 metadata.
          You can only vote once per CIP. (Demo mode with simulated transactions)
        </p>
      </div>
    </div>
  )
}

export default VotingComponent