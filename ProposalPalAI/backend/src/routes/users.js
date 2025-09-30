import express from 'express'
import { dbHelpers } from '../models/database.js'

const router = express.Router()

// GET /api/users/:walletAddress - Get user profile and stats
router.get('/:walletAddress', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.trim()

    if (!walletAddress) {
      return res.status(400).json({
        error: 'Invalid wallet address'
      })
    }

    // Get user data
    let user = await dbHelpers.getUser(walletAddress)
    
    if (!user) {
      // Create user if doesn't exist
      await dbHelpers.upsertUser(walletAddress)
      user = {
        wallet_address: walletAddress,
        total_votes: 0,
        points: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    }

    // Get user's rank from leaderboard
    const leaderboard = await dbHelpers.getLeaderboard()
    const userRank = leaderboard.find(entry => entry.wallet_address === walletAddress)?.rank || null

    res.json({
      walletAddress: user.wallet_address,
      totalVotes: user.total_votes || 0,
      points: user.points || 0,
      rank: userRank,
      joinedAt: user.created_at,
      lastActive: user.updated_at
    })

  } catch (error) {
    console.error('User fetch error:', error)
    res.status(500).json({
      error: 'Failed to fetch user data',
      message: 'Please try again later'
    })
  }
})

// POST /api/users/:walletAddress/profile - Update user profile (for future use)
router.post('/:walletAddress/profile', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.trim()

    if (!walletAddress) {
      return res.status(400).json({
        error: 'Invalid wallet address'
      })
    }

    // Ensure user exists
    await dbHelpers.upsertUser(walletAddress)

    // For now, just return success
    // In the future, this could handle profile updates like display names, etc.
    res.json({
      success: true,
      message: 'Profile updated successfully'
    })

  } catch (error) {
    console.error('Profile update error:', error)
    res.status(500).json({
      error: 'Failed to update profile',
      message: 'Please try again later'
    })
  }
})

// GET /api/users/:walletAddress/achievements - Get user achievements (for future use)
router.get('/:walletAddress/achievements', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.trim()

    if (!walletAddress) {
      return res.status(400).json({
        error: 'Invalid wallet address'
      })
    }

    const user = await dbHelpers.getUser(walletAddress)
    const votes = await dbHelpers.getUserVotes(walletAddress)

    // Calculate achievements based on voting behavior
    const achievements = []

    if (user?.total_votes >= 1) {
      achievements.push({
        id: 'first_vote',
        title: 'First Vote',
        description: 'Cast your first governance vote',
        earnedAt: user.created_at,
        icon: '🗳️'
      })
    }

    if (user?.total_votes >= 5) {
      achievements.push({
        id: 'active_voter',
        title: 'Active Voter',
        description: 'Cast 5 governance votes',
        earnedAt: user.updated_at,
        icon: '⭐'
      })
    }

    if (user?.total_votes >= 10) {
      achievements.push({
        id: 'governance_champion',
        title: 'Governance Champion',
        description: 'Cast 10 governance votes',
        earnedAt: user.updated_at,
        icon: '🏆'
      })
    }

    // Check for vote diversity (voted Yes, No, and Abstain)
    const voteTypes = [...new Set(votes.map(v => v.vote))]
    if (voteTypes.length >= 3) {
      achievements.push({
        id: 'diverse_voter',
        title: 'Diverse Voter',
        description: 'Used all vote options (Yes, No, Abstain)',
        earnedAt: user.updated_at,
        icon: '🎯'
      })
    }

    res.json({
      achievements,
      totalAchievements: achievements.length,
      walletAddress
    })

  } catch (error) {
    console.error('Achievements fetch error:', error)
    res.status(500).json({
      error: 'Failed to fetch achievements',
      message: 'Please try again later'
    })
  }
})

export default router