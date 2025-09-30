import express from 'express'
import Joi from 'joi'
import { dbHelpers } from '../models/database.js'

const router = express.Router()

// Validation schemas
const voteCheckSchema = Joi.object({
  cipNumber: Joi.string().required().trim(),
  walletAddress: Joi.string().required().trim()
})

const voteSubmitSchema = Joi.object({
  cipNumber: Joi.string().required().trim(),
  walletAddress: Joi.string().required().trim(),
  vote: Joi.string().valid('YES', 'NO', 'ABSTAIN').required(),
  txHash: Joi.string().required().trim(),
  timestamp: Joi.number().required()
})

// GET /api/votes/check - Check if user has voted on a CIP
router.get('/check', async (req, res) => {
  try {
    const { error, value } = voteCheckSchema.validate(req.query)
    if (error) {
      return res.status(400).json({
        error: 'Invalid parameters',
        details: error.details[0].message
      })
    }

    const { cipNumber, walletAddress } = value
    const normalizedCipNumber = cipNumber.toUpperCase().replace(/^CIP-?/, 'CIP-')

    const existingVote = await dbHelpers.hasUserVoted(walletAddress, normalizedCipNumber)

    if (existingVote) {
      res.json({
        hasVoted: true,
        vote: existingVote.vote,
        cipNumber: normalizedCipNumber
      })
    } else {
      res.json({
        hasVoted: false,
        cipNumber: normalizedCipNumber
      })
    }

  } catch (error) {
    console.error('Vote check error:', error)
    res.status(500).json({
      error: 'Failed to check vote status',
      message: 'Please try again later'
    })
  }
})

// POST /api/votes/submit - Submit a vote
router.post('/submit', async (req, res) => {
  try {
    const { error, value } = voteSubmitSchema.validate(req.body)
    if (error) {
      return res.status(400).json({
        error: 'Invalid vote data',
        details: error.details[0].message
      })
    }

    const { cipNumber, walletAddress, vote, txHash, timestamp } = value
    const normalizedCipNumber = cipNumber.toUpperCase().replace(/^CIP-?/, 'CIP-')

    // Check if user has already voted
    const existingVote = await dbHelpers.hasUserVoted(walletAddress, normalizedCipNumber)
    if (existingVote) {
      return res.status(409).json({
        error: 'Already voted',
        message: 'You have already voted on this CIP'
      })
    }

    // Ensure user exists
    await dbHelpers.upsertUser(walletAddress)

    // Record the vote
    await dbHelpers.recordVote({
      walletAddress,
      cipNumber: normalizedCipNumber,
      cipTitle: null, // Will be populated from CIP data if available
      vote,
      txHash,
      timestamp
    })

    // Update user stats (1 point per vote)
    await dbHelpers.updateUserStats(walletAddress, 1, 1)

    res.json({
      success: true,
      message: 'Vote recorded successfully',
      vote: {
        cipNumber: normalizedCipNumber,
        vote,
        txHash,
        timestamp
      }
    })

  } catch (error) {
    console.error('Vote submission error:', error)
    
    // Handle duplicate vote error
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(409).json({
        error: 'Already voted',
        message: 'You have already voted on this CIP'
      })
    }

    res.status(500).json({
      error: 'Failed to submit vote',
      message: 'Please try again later'
    })
  }
})

// GET /api/votes/history/:walletAddress - Get user's voting history
router.get('/history/:walletAddress', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.trim()

    if (!walletAddress) {
      return res.status(400).json({
        error: 'Invalid wallet address'
      })
    }

    const votes = await dbHelpers.getUserVotes(walletAddress)

    // Transform the data for frontend consumption
    const formattedVotes = votes.map(vote => ({
      cipNumber: vote.cip_number,
      cipTitle: vote.cip_title,
      vote: vote.vote,
      txHash: vote.tx_hash,
      timestamp: vote.timestamp,
      createdAt: vote.created_at
    }))

    res.json(formattedVotes)

  } catch (error) {
    console.error('Vote history error:', error)
    res.status(500).json({
      error: 'Failed to fetch voting history',
      message: 'Please try again later'
    })
  }
})

// GET /api/votes/stats - Get overall voting statistics
router.get('/stats', async (req, res) => {
  try {
    // This would typically involve more complex queries
    // For now, we'll return basic stats
    const leaderboard = await dbHelpers.getLeaderboard(10)
    
    const totalVoters = leaderboard.length
    const totalVotes = leaderboard.reduce((sum, user) => sum + user.total_votes, 0)

    res.json({
      totalVoters,
      totalVotes,
      averageVotesPerUser: totalVoters > 0 ? (totalVotes / totalVoters).toFixed(1) : 0
    })

  } catch (error) {
    console.error('Vote stats error:', error)
    res.status(500).json({
      error: 'Failed to fetch voting statistics',
      message: 'Please try again later'
    })
  }
})

export default router