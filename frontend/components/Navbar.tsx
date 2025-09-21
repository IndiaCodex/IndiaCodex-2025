'use client';

import Link from 'next/link';
import { Home, Building, User, FileText, Shield, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCardanoWallet } from '@/contexts/CardanoWalletContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { connected, connecting, address, balance, connectWallet, disconnectWallet } = useCardanoWallet();
  const [mounted, setMounted] = useState(false);
  const [showAdminLink, setShowAdminLink] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Check if admin is logged in by checking localStorage
    const adminSession = localStorage.getItem('acremint_admin_session');
    if (adminSession) {
      try {
        const session = JSON.parse(adminSession);
        const now = new Date().getTime();
        if (session.expiresAt > now) {
          setShowAdminLink(true);
        }
      } catch (error) {
        console.error('Error parsing admin session:', error);
      }
    }
  }, []);

  const handleWalletConnect = async () => {
    try {
      await connectWallet();
      toast.success('Wallet connected successfully!');
    } catch (error: any) {
      toast.error(error.message || 'Failed to connect wallet');
    }
  };

  const handleWalletDisconnect = () => {
    disconnectWallet();
    toast.success('Wallet disconnected');
  };

  const formatAddress = (addr: string) => {
    if (!addr) return '';
    return `${addr.slice(0, 8)}...${addr.slice(-8)}`;
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl border-b border-purple-500/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2 group">
              <Building className="h-8 w-8 text-purple-400 group-hover:text-purple-300 transition-colors" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                AcreMint
              </span>
            </Link>
            
            <div className="hidden md:flex space-x-4">
              <Link
                href="/"
                className="flex items-center space-x-1 text-gray-300 hover:text-purple-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              
              <Link
                href="/marketplace"
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
              >
                <Building className="h-4 w-4" />
                <span>Marketplace</span>
              </Link>
              
              {connected && (
                <>
                  <Link
                    href="/dashboard"
                    className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    <User className="h-4 w-4" />
                    <span>Dashboard</span>
                  </Link>
                  
                  <Link
                    href="/my-properties"
                    className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    <FileText className="h-4 w-4" />
                    <span>My Properties</span>
                  </Link>
                </>
              )}
              
              {showAdminLink && (
                <Link
                  href="/admin/dashboard"
                  className="flex items-center space-x-1 text-yellow-400 hover:text-yellow-300 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  <Shield className="h-4 w-4" />
                  <span>Admin</span>
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {mounted && (
              <>
                {connected ? (
                  <div className="flex items-center space-x-3">
                    <div className="hidden md:block text-right">
                      <div className="text-sm text-gray-300">
                        {formatAddress(address || '')}
                      </div>
                      <div className="text-xs text-purple-400">
                        {balance} ADA
                      </div>
                    </div>
                    <button
                      onClick={handleWalletDisconnect}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                    >
                      <Wallet className="h-4 w-4" />
                      <span>Disconnect</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={handleWalletConnect}
                    disabled={connecting}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 text-white px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
                  >
                    <Wallet className="h-4 w-4" />
                    <span>{connecting ? 'Connecting...' : 'Connect Wallet'}</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
