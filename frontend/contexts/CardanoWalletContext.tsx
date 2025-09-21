'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { BrowserWallet } from '@meshsdk/core';

interface CardanoWalletContextType {
  wallet: BrowserWallet | null;
  connected: boolean;
  connecting: boolean;
  address: string | null;
  balance: string | null;
  network: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  refreshBalance: () => Promise<void>;
}

const CardanoWalletContext = createContext<CardanoWalletContextType | undefined>(undefined);

export function useCardanoWallet() {
  const context = useContext(CardanoWalletContext);
  if (context === undefined) {
    throw new Error('useCardanoWallet must be used within a CardanoWalletProvider');
  }
  return context;
}

interface CardanoWalletProviderProps {
  children: ReactNode;
}

export function CardanoWalletProvider({ children }: CardanoWalletProviderProps) {
  const [wallet, setWallet] = useState<BrowserWallet | null>(null);
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [network, setNetwork] = useState<string | null>(null);

  // Check for existing wallet connection on mount
  useEffect(() => {
    checkWalletConnection();
  }, []);

  const checkWalletConnection = async () => {
    try {
      // Check if Begin Wallet is available
      if (typeof window !== 'undefined' && window.cardano?.begin) {
        // Try to connect if wallet is available
        await connectWallet();
      }
    } catch (error) {
      console.error('Error checking wallet connection:', error);
    }
  };

  const connectWallet = async () => {
    setConnecting(true);
    try {
      // Try Begin Wallet first (preferred for hackathon)
      if (typeof window !== 'undefined' && window.cardano?.begin) {
        const beginWallet = await BrowserWallet.enable('begin');
        setWallet(beginWallet);
        
        // Get wallet details
        const walletAddress = await beginWallet.getChangeAddress();
        const walletBalance = await beginWallet.getBalance();
        const networkId = await beginWallet.getNetworkId();
        
        setAddress(walletAddress);
        setBalance(formatBalance(walletBalance));
        setNetwork(networkId === 0 ? 'Testnet' : 'Mainnet');
        setConnected(true);
        
        console.log('Begin Wallet connected successfully!');
      }
      // Fallback to other Cardano wallets
      else if (typeof window !== 'undefined' && window.cardano) {
        const availableWallets = await BrowserWallet.getInstalledWallets();
        
        if (availableWallets.length > 0) {
          // Try to connect to the first available wallet
          const firstWallet = availableWallets[0];
          const browserWallet = await BrowserWallet.enable(firstWallet.name);
          setWallet(browserWallet);
          
          const walletAddress = await browserWallet.getChangeAddress();
          const walletBalance = await browserWallet.getBalance();
          const networkId = await browserWallet.getNetworkId();
          
          setAddress(walletAddress);
          setBalance(formatBalance(walletBalance));
          setNetwork(networkId === 0 ? 'Testnet' : 'Mainnet');
          setConnected(true);
          
          console.log(`${firstWallet.name} connected successfully!`);
        } else {
          throw new Error('No Cardano wallets found. Please install Begin Wallet.');
        }
      } else {
        throw new Error('Cardano wallet not detected. Please install Begin Wallet from https://begin.is/');
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      throw error;
    } finally {
      setConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setWallet(null);
    setConnected(false);
    setAddress(null);
    setBalance(null);
    setNetwork(null);
  };

  const refreshBalance = async () => {
    if (wallet && connected) {
      try {
        const walletBalance = await wallet.getBalance();
        setBalance(formatBalance(walletBalance));
      } catch (error) {
        console.error('Failed to refresh balance:', error);
      }
    }
  };

  const formatBalance = (balance: any): string => {
    try {
      // Convert lovelace to ADA (1 ADA = 1,000,000 lovelace)
      const lovelaceAmount = parseInt(balance[0]?.quantity || '0');
      const adaAmount = lovelaceAmount / 1000000;
      return adaAmount.toFixed(6);
    } catch (error) {
      console.error('Error formatting balance:', error);
      return '0.000000';
    }
  };

  const value: CardanoWalletContextType = {
    wallet,
    connected,
    connecting,
    address,
    balance,
    network,
    connectWallet,
    disconnectWallet,
    refreshBalance,
  };

  return (
    <CardanoWalletContext.Provider value={value}>
      {children}
    </CardanoWalletContext.Provider>
  );
}

