import express from 'express'
import { dbHelpers } from '../models/database.js'

const router = express.Router()

// GET /api/leaderboard - Get governance leaderboard
router.get('/', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 100
    const page = parseInt(req.query.page) || 1
    const offset = (page - 1) * limit

    if (limit > 1000) {
      return res.status(400).json({
        error: 'Limit too high',
        message: 'Maximum limit is 1000'
      })
    }

    // Get leaderboard data
    const leaderboard = await dbHelpers.getLeaderboard(limit + offset)
    
    // Apply pagination
    const paginatedLeaderboard = leaderboard.slice(offset, offset + limit)

    // Format data for frontend
    const formattedLeaderboard = paginatedLeaderboard.map(user => ({
      walletAddress: user.wallet_address,
      totalVotes: user.total_votes,
      points: user.points,
      rank: user.rank
    }))

    res.json({
      leaderboard: formattedLeaderboard,
      pagination: {
        page,
        limit,
        total: leaderboard.length,
        hasMore: leaderboard.length > offset + limit
      },
      generatedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('Leaderboard fetch error:', error)
    res.status(500).json({
      error: 'Failed to fetch leaderboard',
      message: 'Please try again later'
    })
  }
})

// GET /api/leaderboard/top/:count - Get top N users
router.get('/top/:count', async (req, res) => {
  try {
    const count = parseInt(req.params.count)

    if (isNaN(count) || count < 1 || count > 100) {
      return res.status(400).json({
        error: 'Invalid count',
        message: 'Count must be between 1 and 100'
      })
    }

    const leaderboard = await dbHelpers.getLeaderboard(count)

    const formattedLeaderboard = leaderboard.map(user => ({
      walletAddress: user.wallet_address,
      totalVotes: user.total_votes,
      points: user.points,
      rank: user.rank
    }))

    res.json({
      topUsers: formattedLeaderboard,
      count: formattedLeaderboard.length,
      requestedCount: count,
      generatedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('Top users fetch error:', error)
    res.status(500).json({
      error: 'Failed to fetch top users',
      message: 'Please try again later'
    })
  }
})

// GET /api/leaderboard/user/:walletAddress - Get specific user's rank and nearby users
router.get('/user/:walletAddress', async (req, res) => {
  try {
    const walletAddress = req.params.walletAddress.trim()
    const context = parseInt(req.query.context) || 5 // How many users above/below to show

    if (!walletAddress) {
      return res.status(400).json({
        error: 'Invalid wallet address'
      })
    }

    const fullLeaderboard = await dbHelpers.getLeaderboard()
    const userIndex = fullLeaderboard.findIndex(user => user.wallet_address === walletAddress)

    if (userIndex === -1) {
      return res.status(404).json({
        error: 'User not found on leaderboard',
        message: 'User has not voted yet or does not exist'
      })
    }

    const user = fullLeaderboard[userIndex]

    // Get context around user (users above and below)
    const startIndex = Math.max(0, userIndex - context)
    const endIndex = Math.min(fullLeaderboard.length, userIndex + context + 1)
    const contextUsers = fullLeaderboard.slice(startIndex, endIndex)

    const formattedContext = contextUsers.map(u => ({
      walletAddress: u.wallet_address,
      totalVotes: u.total_votes,
      points: u.points,
      rank: u.rank,
      isCurrentUser: u.wallet_address === walletAddress
    }))

    res.json({
      user: {
        walletAddress: user.wallet_address,
        totalVotes: user.total_votes,
        points: user.points,
        rank: user.rank
      },
      context: formattedContext,
      totalUsers: fullLeaderboard.length,
      generatedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('User leaderboard fetch error:', error)
    res.status(500).json({
      error: 'Failed to fetch user leaderboard data',
      message: 'Please try again later'
    })
  }
})

// GET /api/leaderboard/stats - Get leaderboard statistics
router.get('/stats', async (req, res) => {
  try {
    const leaderboard = await dbHelpers.getLeaderboard()
    
    if (leaderboard.length === 0) {
      return res.json({
        totalUsers: 0,
        totalVotes: 0,
        totalPoints: 0,
        averageVotesPerUser: 0,
        averagePointsPerUser: 0,
        topUser: null
      })
    }

    const totalUsers = leaderboard.length
    const totalVotes = leaderboard.reduce((sum, user) => sum + user.total_votes, 0)
    const totalPoints = leaderboard.reduce((sum, user) => sum + user.points, 0)
    const topUser = leaderboard[0]

    res.json({
      totalUsers,
      totalVotes,
      totalPoints,
      averageVotesPerUser: (totalVotes / totalUsers).toFixed(1),
      averagePointsPerUser: (totalPoints / totalUsers).toFixed(1),
      topUser: {
        walletAddress: topUser.wallet_address,
        totalVotes: topUser.total_votes,
        points: topUser.points
      },
      generatedAt: new Date().toISOString()
    })

  } catch (error) {
    console.error('Leaderboard stats error:', error)
    res.status(500).json({
      error: 'Failed to fetch leaderboard statistics',
      message: 'Please try again later'
    })
  }
})

export default router