import React, { useState } from 'react'
import { Search, Loader, AlertCircle, FileText, Clock, Tag } from 'lucide-react'
import axios from 'axios'

const CipLookup = ({ onCipSelect }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [cipData, setCipData] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchTerm.trim()) return

    setLoading(true)
    setError('')
    setCipData(null)

    try {
      const response = await axios.post('/api/cip/summary', {
        cipNumber: searchTerm.trim()
      })

      setCipData(response.data)
      if (onCipSelect) {
        onCipSelect(response.data)
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch CIP information')
    } finally {
      setLoading(false)
    }
  }

  const clearSearch = () => {
    setSearchTerm('')
    setCipData(null)
    setError('')
    if (onCipSelect) {
      onCipSelect(null)
    }
  }

  return (
    <div className="cip-lookup">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter CIP number or title (e.g., CIP-1, CIP-30)"
            className="search-input"
            disabled={loading}
          />
          {searchTerm && (
            <button
              type="button"
              onClick={clearSearch}
              className="clear-btn"
              disabled={loading}
            >
              ×
            </button>
          )}
        </div>
        <button 
          type="submit" 
          disabled={loading || !searchTerm.trim()}
          className="search-btn"
        >
          {loading ? <Loader className="spinning" size={16} /> : 'Search'}
        </button>
      </form>

      {error && (
        <div className="error-message">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {cipData && (
        <div className="cip-result">
          <div className="cip-header">
            <div className="cip-title">
              <FileText size={20} />
              <h3>{cipData.title}</h3>
            </div>
            <div className="cip-metadata">
              <span className={`status ${cipData.status?.toLowerCase()}`}>
                <Clock size={14} />
                {cipData.status}
              </span>
              {cipData.category && (
                <span className="category">
                  <Tag size={14} />
                  {cipData.category}
                </span>
              )}
            </div>
          </div>

          <div className="ai-summary">
            <h4>AI Summary</h4>
            <p>{cipData.aiSummary}</p>
          </div>

          {cipData.link && (
            <div className="cip-links">
              <a 
                href={cipData.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="external-link"
              >
                View Full CIP →
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default CipLookup