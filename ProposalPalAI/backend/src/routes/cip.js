// import express from 'express'
// import axios from 'axios'
// import Joi from 'joi'
// import { dbHelpers } from '../models/database.js'

// const router = express.Router()

// // Validation schema
// const cipSearchSchema = Joi.object({
//   cipNumber: Joi.string().required().trim().max(50)
// })

// // Mock CIP data for testing (in real implementation, this would fetch from GitHub)
// const mockCipData = {
//   'CIP-1': {
//     title: 'CIP Process',
//     status: 'Active',
//     category: 'Process',
//     link: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0001/CIP-0001.md'
//   },
//   'CIP-30': {
//     title: 'Cardano dApp-Wallet Web Bridge',
//     status: 'Active',
//     category: 'Wallets',
//     link: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0030/CIP-0030.md'
//   },
//   'CIP-25': {
//     title: 'NFT Metadata Standard',
//     status: 'Active',
//     category: 'Metadata',
//     link: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0025/CIP-0025.md'
//   },
//   'CIP-68': {
//     title: 'Datum Metadata Standard',
//     status: 'Proposed',
//     category: 'Metadata',
//     link: 'https://github.com/cardano-foundation/CIPs/blob/master/CIP-0068/CIP-0068.md'
//   }
// }

// // Generate AI summary for CIP using Gaia Node
// const generateAISummary = async (cipData) => {
//   try {
//     // Check if Gaia Node endpoint is configured
//     const gaiaEndpoint = process.env.GAIA_ENDPOINT || process.env.OPENAI_ENDPOINT
//     const apiKey = process.env.GAIA_API_KEY || process.env.OPENAI_API_KEY
//     const model = process.env.AI_MODEL || 'gpt-3.5-turbo'
    
//     if (gaiaEndpoint && apiKey) {
//       console.log(`Generating AI summary for ${cipData.number} using Gaia Node API`)
      
//       const requestPayload = {
//         model: model,
//         messages: [
//           {
//             role: 'user',
//             content: `Explain CIP-${cipData.number.replace('CIP-', '')} "${cipData.title}" briefly.`
//           }
//         ],
//         max_tokens: 100,
//         temperature: 0.5
//       }
      
//       const requestConfig = {
//         headers: {
//           'Authorization': `Bearer ${apiKey}`,
//           'Content-Type': 'application/json'
//         },
//         timeout: 30000 // 30 second timeout
//       }
      
//       try {
//         const response = await axios.post(gaiaEndpoint, requestPayload, requestConfig)
        
//         if (response.data.choices && response.data.choices[0] && response.data.choices[0].message) {
//           const aiSummary = response.data.choices[0].message.content.trim()
//           console.log(`✅ AI summary generated successfully for ${cipData.number}`)
//           return aiSummary
//         } else {
//           console.warn('Unexpected API response format, using fallback')
//           throw new Error('Invalid response format from AI API')
//         }
//       } catch (apiError) {
//         console.error(`❌ AI API Error for ${cipData.number}:`, apiError.message)
//         if (apiError.response) {
//           console.error('Response status:', apiError.response.status)
//           console.error('Response data:', apiError.response.data)
//         }
//         throw apiError
//       }
//     } else {
//       console.log('AI API not configured, using fallback summaries')
//     }
    
//     // Fallback to predefined summaries if API is not available
//     const summaries = {
//       'CIP-1': 'This CIP defines the process for proposing, discussing, and implementing Cardano Improvement Proposals. It establishes the framework for community-driven development and governance of the Cardano ecosystem.',
//       'CIP-30': 'This standard defines how decentralized applications (dApps) can interact with Cardano wallets through a standardized web bridge API. It enables secure wallet connections and transaction signing for web-based applications.',
//       'CIP-25': 'This CIP establishes a metadata standard for Non-Fungible Tokens (NFTs) on Cardano, defining how NFT properties, images, and attributes should be structured and stored on-chain.',
//       'CIP-68': 'This proposal introduces a new standard for storing metadata directly in transaction datums, providing more flexible and efficient metadata handling for various Cardano native assets.'
//     }

//     return summaries[cipData.number] || 'This CIP proposes improvements to the Cardano blockchain ecosystem, focusing on enhancing functionality, security, or user experience through technical standards and protocols.'
    
//   } catch (error) {
//     console.error(`Error generating AI summary for ${cipData.number}:`, error.message)
    
//     // Return fallback summary on error
//     const fallbackSummaries = {
//       'CIP-1': 'This CIP defines the process for proposing, discussing, and implementing Cardano Improvement Proposals. It establishes the framework for community-driven development and governance of the Cardano ecosystem.',
//       'CIP-30': 'This standard defines how decentralized applications (dApps) can interact with Cardano wallets through a standardized web bridge API. It enables secure wallet connections and transaction signing for web-based applications.',
//       'CIP-25': 'This CIP establishes a metadata standard for Non-Fungible Tokens (NFTs) on Cardano, defining how NFT properties, images, and attributes should be structured and stored on-chain.',
//       'CIP-68': 'This proposal introduces a new standard for storing metadata directly in transaction datums, providing more flexible and efficient metadata handling for various Cardano native assets.'
//     }
    
//     return fallbackSummaries[cipData.number] || 'Unable to generate AI summary at this time. Please refer to the full CIP document for details.'
//   }
// }

// // POST /api/cip/summary - Get CIP summary
// router.post('/summary', async (req, res) => {
//   try {
//     // Validate input
//     const { error, value } = cipSearchSchema.validate(req.body)
//     if (error) {
//       return res.status(400).json({
//         error: 'Invalid input',
//         details: error.details[0].message
//       })
//     }

//     const { cipNumber } = value
//     const normalizedCipNumber = cipNumber.toUpperCase().replace(/^CIP-?/, 'CIP-')

//     // Check cache first
//     const cachedCip = await dbHelpers.getCachedCip(normalizedCipNumber)
//     if (cachedCip) {
//       return res.json({
//         number: normalizedCipNumber,
//         title: cachedCip.title,
//         status: cachedCip.status,
//         category: cachedCip.category,
//         aiSummary: cachedCip.ai_summary,
//         link: cachedCip.link,
//         cached: true
//       })
//     }

//     // Get CIP data (mock data for demo)
//     const cipData = mockCipData[normalizedCipNumber]
//     if (!cipData) {
//       return res.status(404).json({
//         error: 'CIP not found',
//         message: `CIP ${normalizedCipNumber} does not exist or is not yet available.`
//       })
//     }

//     // Generate AI summary
//     const aiSummary = await generateAISummary({
//       number: normalizedCipNumber,
//       ...cipData
//     })

//     // Prepare response data
//     const responseData = {
//       number: normalizedCipNumber,
//       title: cipData.title,
//       status: cipData.status,
//       category: cipData.category,
//       aiSummary,
//       link: cipData.link,
//       cached: false
//     }

//     // Cache the result
//     try {
//       await dbHelpers.cacheCip({
//         cipNumber: normalizedCipNumber,
//         title: cipData.title,
//         status: cipData.status,
//         category: cipData.category,
//         aiSummary,
//         link: cipData.link
//       })
//     } catch (cacheError) {
//       console.error('Cache error:', cacheError)
//       // Continue without caching
//     }

//     res.json(responseData)

//   } catch (error) {
//     console.error('CIP Summary Error:', error)
//     res.status(500).json({
//       error: 'Failed to fetch CIP summary',
//       message: 'Please try again later'
//     })
//   }
// })

// // GET /api/cip/list - Get available CIPs (for demo purposes)
// router.get('/list', (req, res) => {
//   const cipList = Object.entries(mockCipData).map(([number, data]) => ({
//     number,
//     title: data.title,
//     status: data.status,
//     category: data.category
//   }))

//   res.json({
//     cips: cipList,
//     total: cipList.length
//   })
// })

// export default router

import express from 'express'
import axios from 'axios'
import Joi from 'joi'
import { dbHelpers } from '../models/database.js'

const router = express.Router()

// Validation schema
const cipSearchSchema = Joi.object({
  cipNumber: Joi.string().required().trim().max(50)
})

// Fetch actual CIP data from GitHub
const fetchCipData = async (cipNumber) => {
  try {
    const cipId = cipNumber.replace('CIP-', '').padStart(4, '0')
    //const githubUrl = `https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-${cipId}/CIP-${cipId}.md`
    const githubUrl = `https://raw.githubusercontent.com/cardano-foundation/CIPs/master/CIP-${cipId}/README.md`
    
    const response = await axios.get(githubUrl, {
      timeout: 10000,
      headers: {
        'Accept': 'text/markdown',
        'User-Agent': 'Cardano-CIP-Service'
      }
    })
    
    if (response.status !== 200) {
      throw new Error(`GitHub returned status ${response.status}`)
    }
    
    const markdownContent = response.data
    
    // Extract metadata from CIP markdown
    const titleMatch = markdownContent.match(/^# CIP-\d+\s+(.+)$/m)
    const statusMatch = markdownContent.match(/Status:\s*(.+)$/mi)
    const categoryMatch = markdownContent.match(/Category:\s*(.+)$/mi)
    
    return {
      title: titleMatch ? titleMatch[1].trim() : `CIP-${cipId}`,
      status: statusMatch ? statusMatch[1].trim() : 'Unknown',
      category: categoryMatch ? categoryMatch[1].trim() : 'Miscellaneous',
      content: markdownContent,
      link: `https://github.com/cardano-foundation/CIPs/blob/master/CIP-${cipId}/README.md`
    }
    
  } catch (error) {
    console.error(`Error fetching CIP data for ${cipNumber}:`, error.message)
    
    // Fallback to GitHub API if direct file fetch fails
    try {
      const cipId = cipNumber.replace('CIP-', '')
      const apiUrl = `https://api.github.com/repos/cardano-foundation/CIPs/contents/CIP-${cipId.padStart(4, '0')}/README.md`
      
      const response = await axios.get(apiUrl, {
        timeout: 10000,
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Cardano-CIP-Service'
        }
      })
      
      if (response.data && response.data.content) {
        const content = Buffer.from(response.data.content, 'base64').toString('utf-8')
        const titleMatch = content.match(/^# CIP-\d+\s+(.+)$/m)
        const statusMatch = content.match(/Status:\s*(.+)$/mi)
        const categoryMatch = content.match(/Category:\s*(.+)$/mi)
        
        return {
          title: titleMatch ? titleMatch[1].trim() : `CIP-${cipId}`,
          status: statusMatch ? statusMatch[1].trim() : 'Unknown',
          category: categoryMatch ? categoryMatch[1].trim() : 'Miscellaneous',
          content: content,
          link: `https://github.com/cardano-foundation/CIPs/blob/master/CIP-${cipId.padStart(4, '0')}/README.md`
        }
      }
    } catch (fallbackError) {
      console.error(`Fallback GitHub API also failed for ${cipNumber}:`, fallbackError.message)
      throw new Error(`CIP ${cipNumber} not found or unavailable`)
    }
    
    throw new Error(`CIP ${cipNumber} not found or unavailable`)
  }
}

// Generate AI summary for CIP using Gaia Node's OpenAI-compatible API
const generateAISummary = async (cipData) => {
  try {
    const gaiaEndpoint = process.env.GAIA_ENDPOINT
    const apiKey = process.env.GAIA_API_KEY
    
    if (!gaiaEndpoint || !apiKey) {
      throw new Error('Gaia Node API not configured')
    }

    console.log(`Generating AI summary for ${cipData.number} using Gaia Node API`)
    
    const requestPayload = {
      model: 'gpt-4', // Gaia Node likely uses GPT-4 or equivalent
      messages: [
        {
          role: 'system',
          content: 'You are an expert on Cardano Improvement Proposals (CIPs). Provide clear, concise summaries that explain the purpose and significance of each CIP to both technical and non-technical audiences.'
        },
        {
          role: 'user',
          content: `Please provide a comprehensive summary of ${cipData.number} titled "${cipData.title}". 
                   Focus on explaining what problem it solves, how it works, and its importance to the Cardano ecosystem.
                   Keep the summary under 200 words and make it accessible to both developers and Cardano users.`
        }
      ],
      max_tokens: 300,
      temperature: 0.3, // Lower temperature for more factual responses
      top_p: 0.9
    }
    
    const requestConfig = {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 45000 // 45 second timeout for AI processing
    }
    
    const response = await axios.post(gaiaEndpoint, requestPayload, requestConfig)
    
    if (response.data.choices && response.data.choices[0] && response.data.choices[0].message) {
      const aiSummary = response.data.choices[0].message.content.trim()
      console.log(`✅ AI summary generated successfully for ${cipData.number}`)
      return aiSummary
    }
    
    throw new Error('Invalid response format from Gaia Node API')
    
  } catch (error) {
    console.error(`❌ Gaia Node API Error for ${cipData.number}:`, error.message)
    
    // Fallback: Generate basic summary from CIP content
    try {
      const firstParagraph = cipData.content.split('\n\n').find(p => 
        p.length > 50 && !p.startsWith('#') && !p.startsWith('---') && !p.includes('CIP-')
      )
      
      return firstParagraph ? 
        firstParagraph.substring(0, 250) + (firstParagraph.length > 250 ? '...' : '') :
        `CIP-${cipData.number.replace('CIP-', '')} "${cipData.title}" addresses aspects of the Cardano blockchain. Status: ${cipData.status}, Category: ${cipData.category}.`
        
    } catch (fallbackError) {
      return `This CIP (${cipData.number}) proposes improvements to the Cardano blockchain. Title: ${cipData.title}, Status: ${cipData.status}.`
    }
  }
}

// POST /api/cip/summary - Get CIP summary
router.post('/summary', async (req, res) => {
  try {
    // Validate input
    const { error, value } = cipSearchSchema.validate(req.body)
    if (error) {
      return res.status(400).json({
        error: 'Invalid input',
        details: error.details[0].message
      })
    }

    const { cipNumber } = value
    const normalizedCipNumber = cipNumber.toUpperCase().replace(/^CIP-?/, 'CIP-')

    // Check cache first
    const cachedCip = await dbHelpers.getCachedCip(normalizedCipNumber)
    if (cachedCip) {
      return res.json({
        number: normalizedCipNumber,
        title: cachedCip.title,
        status: cachedCip.status,
        category: cachedCip.category,
        aiSummary: cachedCip.ai_summary,
        link: cachedCip.link,
        cached: true
      })
    }

    // Fetch actual CIP data from GitHub
    const cipData = await fetchCipData(normalizedCipNumber)

    // Generate AI summary using Gaia Node
    const aiSummary = await generateAISummary({
      number: normalizedCipNumber,
      ...cipData
    })

    // Prepare response data
    const responseData = {
      number: normalizedCipNumber,
      title: cipData.title,
      status: cipData.status,
      category: cipData.category,
      aiSummary,
      link: cipData.link,
      cached: false
    }

    // Cache the result
    try {
      await dbHelpers.cacheCip({
        cipNumber: normalizedCipNumber,
        title: cipData.title,
        status: cipData.status,
        category: cipData.category,
        aiSummary,
        link: cipData.link
      })
    } catch (cacheError) {
      console.error('Cache error:', cacheError)
      // Continue without caching
    }

    res.json(responseData)

  } catch (error) {
    console.error('CIP Summary Error:', error)
    
    if (error.message.includes('not found')) {
      return res.status(404).json({
        error: 'CIP not found',
        message: error.message
      })
    }
    
    res.status(500).json({
      error: 'Failed to fetch CIP summary',
      message: 'Please try again later'
    })
  }
})

// GET /api/cip/list - Get available CIPs from GitHub
router.get('/list', async (req, res) => {
  try {
    // Fetch CIP list from GitHub API
    const response = await axios.get(
      'https://api.github.com/repos/cardano-foundation/CIPs/contents',
      {
        timeout: 10000,
        headers: {
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'Cardano-CIP-Service'
        }
      }
    )
    
    const cipDirs = response.data.filter(item => 
      item.type === 'dir' && item.name.startsWith('CIP-')
    )
    
    const cipList = await Promise.all(
      cipDirs.map(async (dir) => {
        try {
          const cipNumber = dir.name
          const cipData = await fetchCipData(cipNumber)
          return {
            number: cipNumber,
            title: cipData.title,
            status: cipData.status,
            category: cipData.category
          }
        } catch (error) {
          return null
        }
      })
    )
    
    // Filter out failed fetches and sort by CIP number
    const validCips = cipList.filter(cip => cip !== null).sort((a, b) => {
      const numA = parseInt(a.number.replace('CIP-', ''))
      const numB = parseInt(b.number.replace('CIP-', ''))
      return numA - numB
    })

    res.json({
      cips: validCips,
      total: validCips.length
    })
    
  } catch (error) {
    console.error('Error fetching CIP list:', error)
    res.status(500).json({
      error: 'Failed to fetch CIP list',
      message: 'Please try again later'
    })
  }
})

export default router