import sqlite3 from 'sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Database file path
const DB_PATH = path.join(__dirname, '../../data/proposalpal.db')

// Create database connection
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err.message)
  } else {
    console.log('📦 Connected to SQLite database')
  }
})

// Initialize database tables
export const initializeDatabase = () => {
  db.serialize(() => {
    // Users table
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        wallet_address TEXT UNIQUE NOT NULL,
        total_votes INTEGER DEFAULT 0,
        points INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Votes table
    db.run(`
      CREATE TABLE IF NOT EXISTS votes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        wallet_address TEXT NOT NULL,
        cip_number TEXT NOT NULL,
        cip_title TEXT,
        vote TEXT NOT NULL CHECK (vote IN ('YES', 'NO', 'ABSTAIN')),
        tx_hash TEXT,
        timestamp INTEGER NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(wallet_address, cip_number)
      )
    `)

    // CIP cache table for storing AI summaries
    db.run(`
      CREATE TABLE IF NOT EXISTS cip_cache (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        cip_number TEXT UNIQUE NOT NULL,
        title TEXT,
        status TEXT,
        category TEXT,
        ai_summary TEXT,
        link TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // Create indexes for better performance
    db.run('CREATE INDEX IF NOT EXISTS idx_votes_wallet ON votes(wallet_address)')
    db.run('CREATE INDEX IF NOT EXISTS idx_votes_cip ON votes(cip_number)')
    db.run('CREATE INDEX IF NOT EXISTS idx_users_points ON users(points DESC)')

    console.log('✅ Database tables initialized')
  })
}

// Database helper functions
export const dbHelpers = {
  // Get user by wallet address
  getUser: (walletAddress) => {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM users WHERE wallet_address = ?',
        [walletAddress],
        (err, row) => {
          if (err) reject(err)
          else resolve(row)
        }
      )
    })
  },

  // Create or update user
  upsertUser: (walletAddress) => {
    return new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO users (wallet_address) VALUES (?)
         ON CONFLICT(wallet_address) DO UPDATE SET updated_at = CURRENT_TIMESTAMP`,
        [walletAddress],
        function(err) {
          if (err) reject(err)
          else resolve({ id: this.lastID, walletAddress })
        }
      )
    })
  },

  // Update user points and vote count
  updateUserStats: (walletAddress, pointsIncrement = 1, votesIncrement = 1) => {
    return new Promise((resolve, reject) => {
      db.run(
        `UPDATE users SET 
         total_votes = total_votes + ?, 
         points = points + ?,
         updated_at = CURRENT_TIMESTAMP
         WHERE wallet_address = ?`,
        [votesIncrement, pointsIncrement, walletAddress],
        function(err) {
          if (err) reject(err)
          else resolve({ changes: this.changes })
        }
      )
    })
  },

  // Check if user has voted on a CIP
  hasUserVoted: (walletAddress, cipNumber) => {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT vote FROM votes WHERE wallet_address = ? AND cip_number = ?',
        [walletAddress, cipNumber],
        (err, row) => {
          if (err) reject(err)
          else resolve(row)
        }
      )
    })
  },

  // Record a vote
  recordVote: (voteData) => {
    return new Promise((resolve, reject) => {
      const { walletAddress, cipNumber, cipTitle, vote, txHash, timestamp } = voteData
      
      db.run(
        `INSERT INTO votes (wallet_address, cip_number, cip_title, vote, tx_hash, timestamp)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [walletAddress, cipNumber, cipTitle, vote, txHash, timestamp],
        function(err) {
          if (err) reject(err)
          else resolve({ id: this.lastID })
        }
      )
    })
  },

  // Get user voting history
  getUserVotes: (walletAddress) => {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM votes WHERE wallet_address = ? ORDER BY timestamp DESC',
        [walletAddress],
        (err, rows) => {
          if (err) reject(err)
          else resolve(rows)
        }
      )
    })
  },

  // Get leaderboard
  getLeaderboard: (limit = 100) => {
    return new Promise((resolve, reject) => {
      db.all(
        `SELECT 
           wallet_address,
           total_votes,
           points,
           ROW_NUMBER() OVER (ORDER BY points DESC, total_votes DESC) as rank
         FROM users 
         WHERE total_votes > 0
         ORDER BY points DESC, total_votes DESC
         LIMIT ?`,
        [limit],
        (err, rows) => {
          if (err) reject(err)
          else resolve(rows)
        }
      )
    })
  },

  // Cache CIP data
  cacheCip: (cipData) => {
    return new Promise((resolve, reject) => {
      const { cipNumber, title, status, category, aiSummary, link } = cipData
      
      db.run(
        `INSERT OR REPLACE INTO cip_cache 
         (cip_number, title, status, category, ai_summary, link, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
        [cipNumber, title, status, category, aiSummary, link],
        function(err) {
          if (err) reject(err)
          else resolve({ id: this.lastID })
        }
      )
    })
  },

  // Get cached CIP data
  getCachedCip: (cipNumber) => {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM cip_cache WHERE cip_number = ?',
        [cipNumber],
        (err, row) => {
          if (err) reject(err)
          else resolve(row)
        }
      )
    })
  }
}

export default db