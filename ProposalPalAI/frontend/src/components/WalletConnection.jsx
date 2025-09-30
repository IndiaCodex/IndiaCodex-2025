import React, { useState, useEffect, useRef } from 'react'
import { Wallet, LogOut, AlertCircle, CheckCircle } from 'lucide-react'

// Utility function to convert hex address to readable format
const convertAddress = (hexAddress) => {
  try {
    // Remove 0x prefix if present
    if (hexAddress.startsWith('0x')) {
      hexAddress = hexAddress.slice(2)
    }
    
    // For proper Cardano address display, we need to handle CBOR-encoded addresses
    // This is a simplified conversion - in production use @emurgo/cardano-serialization-lib-browser
    
    // If it looks like a hex-encoded CBOR address, try to extract readable parts
    if (hexAddress.length > 50 && hexAddress.match(/^[0-9a-fA-F]+$/)) {
      // Extract what looks like address components
      // This is a simplified approach for demo purposes
      const addressPart = hexAddress.slice(0, 58) // Standard Cardano address length
      return `addr1${addressPart.slice(0, 8)}...${addressPart.slice(-8)}`
    }
    
    // If it's already in bech32 format or readable format, return as is
    if (hexAddress.startsWith('addr1')) {
      return hexAddress
    }
    
    // Default formatting for other address types
    return hexAddress.slice(0, 8) + '...' + hexAddress.slice(-8)
  } catch (error) {
    console.error('Address conversion error:', error)
    return hexAddress
  }
}

const WalletConnection = () => {
  const [connected, setConnected] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [walletApi, setWalletApi] = useState(null)
  const [selectedWallet, setSelectedWallet] = useState(null)
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [availableWallets, setAvailableWallets] = useState([])
  const [showOptions, setShowOptions] = useState(false)
  const dropdownRef = useRef(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowOptions(false)
      }
    }

    if (showOptions) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showOptions])

  // Detect available wallets on component mount
  useEffect(() => {
    const detectWallets = () => {
      const wallets = []
      
      if (window.cardano) {
        // Common Cardano wallets
        const walletNames = ['nami', 'yoroi', 'eternl', 'flint', 'gerowallet', 'typhon', 'nufi']
        
        walletNames.forEach(name => {
          if (window.cardano[name]) {
            wallets.push({
              name: name,
              displayName: getWalletDisplayName(name),
              icon: getWalletIcon(name),
              api: window.cardano[name]
            })
          }
        })
      }
      
      setAvailableWallets(wallets)
      console.log('Detected wallets:', wallets.map(w => w.displayName))
    }

    detectWallets()
    
    // Check for existing connection
    checkExistingConnection()
  }, [])

  const getWalletDisplayName = (name) => {
    const displayNames = {
      'nami': 'Nami',
      'yoroi': 'Yoroi',
      'eternl': 'Eternl',
      'flint': 'Flint',
      'gerowallet': 'GeroWallet',
      'typhon': 'Typhon',
      'nufi': 'NuFi'
    }
    return displayNames[name] || name.charAt(0).toUpperCase() + name.slice(1)
  }

  const getWalletIcon = (name) => {
    // For demo purposes, using wallet emojis. In production, use actual wallet icons
    const icons = {
      'nami': '🌊',
      'yoroi': '🦎',
      'eternl': '♾️',
      'flint': '🔥',
      'gerowallet': '⚡',
      'typhon': '🌪️',
      'nufi': '🔒'
    }
    return icons[name] || '💳'
  }

  const checkExistingConnection = async () => {
    try {
      const savedWallet = localStorage.getItem('connectedWallet')
      const savedAddress = localStorage.getItem('walletAddress')
      
      if (savedWallet && savedAddress) {
        const wallet = availableWallets.find(w => w.name === savedWallet)
        if (wallet && wallet.api) {
          try {
            const api = await wallet.api.enable()
            const addresses = await api.getUsedAddresses()
            if (addresses.length > 0) {
              setWalletApi(api)
              setSelectedWallet(wallet)
              setAddress(savedAddress)
              setConnected(true)
            }
          } catch (err) {
            console.log('Failed to auto-reconnect:', err)
            localStorage.removeItem('connectedWallet')
            localStorage.removeItem('walletAddress')
          }
        }
      }
    } catch (err) {
      console.error('Error checking existing connection:', err)
    }
  }

  // Re-check connection when wallets are detected
  useEffect(() => {
    if (availableWallets.length > 0 && !connected) {
      checkExistingConnection()
    }
  }, [availableWallets])

  // Make wallet API available to other components
  useEffect(() => {
    if (connected && walletApi && address) {
      window.connectedWallet = {
        api: walletApi,
        address: address,
        connected: true,
        name: selectedWallet?.displayName || 'Unknown'
      }
    } else {
      window.connectedWallet = {
        api: null,
        address: '',
        connected: false,
        name: null
      }
    }
  }, [connected, walletApi, address, selectedWallet])

  const handleConnect = async (wallet) => {
    try {
      setError('')
      setConnecting(true)
      setSelectedWallet(wallet)
      setShowOptions(false) // Close dropdown when connecting
      
      console.log('Connecting to wallet:', wallet.displayName)
      
      // Enable the wallet
      const api = await wallet.api.enable()
      
      // Get wallet addresses
      const usedAddresses = await api.getUsedAddresses()
      const unusedAddresses = await api.getUnusedAddresses()
      
      let rawAddress = ''
      
      if (usedAddresses.length > 0) {
        rawAddress = usedAddresses[0]
      } else if (unusedAddresses.length > 0) {
        rawAddress = unusedAddresses[0]
      } else {
        throw new Error('No addresses found in wallet')
      }

      console.log('Raw address from wallet:', rawAddress)

      // Convert the address to readable format
      const readableAddress = convertAddress(rawAddress)
      
      console.log('Converted address:', readableAddress)

      setWalletApi(api)
      setAddress(readableAddress)
      setConnected(true)

      // Save connection info
      localStorage.setItem('connectedWallet', wallet.name)
      localStorage.setItem('walletAddress', readableAddress)
      
      console.log('Successfully connected to:', wallet.displayName)
      
    } catch (err) {
      console.error('Wallet connection error:', err)
      setError(`Failed to connect to ${wallet.displayName}: ${err.message}`)
      setSelectedWallet(null)
    } finally {
      setConnecting(false)
    }
  }

  const handleDisconnect = () => {
    setWalletApi(null)
    setAddress('')
    setConnected(false)
    setSelectedWallet(null)
    setError('')
    
    // Clear saved connection info
    localStorage.removeItem('connectedWallet')
    localStorage.removeItem('walletAddress')
    
    console.log('Wallet disconnected successfully')
  }

  const formatAddress = (addr) => {
    if (!addr) return ''
    return `${addr.slice(0, 8)}...${addr.slice(-8)}`
  }

  if (connected && address) {
    return (
      <div className="wallet-connected">
        <div className="wallet-info">
          <CheckCircle className="wallet-icon connected" size={20} />
          <span className="wallet-name">{selectedWallet?.displayName || 'Connected'}</span>
          <span className="wallet-address">{formatAddress(address)}</span>
          <button 
            onClick={handleDisconnect}
            className="disconnect-btn"
            title="Disconnect Wallet"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    )
  }

  if (availableWallets.length === 0) {
    return (
      <div className="wallet-connection" ref={dropdownRef}>
        <button 
          className="connect-btn"
          onClick={() => setShowOptions(!showOptions)}
          title="No wallets detected - click for help"
        >
          <AlertCircle size={16} />
          <span>No Wallets</span>
        </button>
        
        {showOptions && (
          <div className="wallet-options">
            <div className="no-wallets">
              <AlertCircle size={20} />
              <h3>No Cardano Wallets Found</h3>
              <p>Please install a supported Cardano wallet extension:</p>
              <ul>
                <li>• Nami Wallet</li>
                <li>• Yoroi Wallet</li>
                <li>• Eternl Wallet</li>
                <li>• Flint Wallet</li>
                <li>• GeroWallet</li>
              </ul>
              <p>After installation, refresh this page to connect.</p>
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="wallet-connection" ref={dropdownRef}>
      <button 
        className="connect-btn"
        onClick={() => setShowOptions(!showOptions)}
        title="Connect Cardano Wallet"
      >
        <Wallet size={16} />
        <span>Connect</span>
      </button>
      
      {showOptions && (
        <div className="wallet-options">
          {error && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}
          
          <h3>Connect Your Cardano Wallet</h3>
          <p>Choose from your installed wallet extensions to participate in governance voting</p>
          
          <div className="wallet-buttons">
            {availableWallets.map((wallet) => (
              <button
                key={wallet.name}
                onClick={() => handleConnect(wallet)}
                disabled={connecting}
                className={`wallet-btn ${connecting && selectedWallet?.name === wallet.name ? 'connecting' : ''}`}
                title={`Connect ${wallet.displayName}`}
              >
                <span className="wallet-icon">{wallet.icon}</span>
                <span>{connecting && selectedWallet?.name === wallet.name ? 'Connecting...' : wallet.displayName}</span>
              </button>
            ))}
          </div>
          
          <div className="wallet-note">
            <p><strong>Note:</strong> Make sure your wallet is set to Cardano testnet for testing purposes.</p>
            <p>Supported wallets: Nami, Yoroi, Eternl, Flint, Gero, and more.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default WalletConnection