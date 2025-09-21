'use client';

import Link from 'next/link';
import { ArrowRight, Building2, Coins, Shield, Users, Sparkles, Zap, Globe } from 'lucide-react';
import { useEffect, useState } from 'react';
import NeuralBackground from '@/components/NeuralBackground';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <NeuralBackground />
      
      <div className="relative z-10 space-y-20">
        {/* Hero Section */}
        <section className="text-center py-24 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="h-8 w-8 text-purple-400 mr-3" />
              <span className="text-purple-400 font-semibold text-lg tracking-wide">Powered by Cardano</span>
              <Sparkles className="h-8 w-8 text-purple-400 ml-3" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                AcreMint
              </span>
              <br />
              <span className="text-4xl md:text-5xl text-white">
                Fractional Real Estate
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Revolutionize land ownership with <span className="text-purple-400 font-semibold">Cardano blockchain technology</span>. 
              Tokenize properties, enable fractional ownership, and unlock unlimited liquidity with ADA-powered smart contracts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                href="/marketplace"
                className="group relative bg-gradient-to-r from-purple-600 to-blue-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 flex items-center gap-3 shadow-2xl hover:shadow-purple-500/25"
              >
                <Globe className="h-6 w-6 group-hover:animate-pulse" />
                Explore Properties 
                <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              {mounted && (
                <Link
                  href="/dashboard"
                  className="group bg-slate-800/50 backdrop-blur-sm border border-purple-500/30 text-purple-300 px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-700/50 transition-all duration-300 flex items-center gap-3"
                >
                  <Zap className="h-6 w-6 group-hover:text-yellow-400 transition-colors" />
                  List Your Property
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-4 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Next-Generation <span className="text-purple-400">Real Estate</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Built on Cardano's sustainable and scalable blockchain for the future of property investment
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Building2 className="h-14 w-14 text-purple-400 mb-6 group-hover:text-pink-400 transition-colors" />
              <h3 className="text-2xl font-bold mb-4 text-white">Cardano Native Tokens</h3>
              <p className="text-gray-300 leading-relaxed">
                Properties represented as Cardano native tokens, enabling seamless fractional ownership and trading
              </p>
            </div>
            
            <div className="group bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Coins className="h-14 w-14 text-green-400 mb-6 group-hover:text-emerald-400 transition-colors" />
              <h3 className="text-2xl font-bold mb-4 text-white">ADA Payments</h3>
              <p className="text-gray-300 leading-relaxed">
                Purchase property shares with ADA tokens, leveraging Cardano's efficient and sustainable blockchain
              </p>
            </div>
            
            <div className="group bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Shield className="h-14 w-14 text-blue-400 mb-6 group-hover:text-cyan-400 transition-colors" />
              <h3 className="text-2xl font-bold mb-4 text-white">Plutus Smart Contracts</h3>
              <p className="text-gray-300 leading-relaxed">
                Secure, auditable smart contracts built with Aiken ensure transparent and tamper-proof transactions
              </p>
            </div>
            
            <div className="group bg-slate-800/30 backdrop-blur-sm border border-purple-500/20 p-8 rounded-2xl hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105">
              <Users className="h-14 w-14 text-orange-400 mb-6 group-hover:text-yellow-400 transition-colors" />
              <h3 className="text-2xl font-bold mb-4 text-white">Decentralized Ownership</h3>
              <p className="text-gray-300 leading-relaxed">
                Fair and transparent property ownership distribution powered by Cardano's UTXO model
              </p>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="px-4 max-w-6xl mx-auto">
          <div className="bg-slate-800/20 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-12">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
              How <span className="text-purple-400">AcreMint</span> Works
            </h2>
            
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center group">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold group-hover:scale-110 transition-transform">
                  1
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Connect Begin Wallet</h3>
                <p className="text-gray-300 leading-relaxed">
                  Connect your Begin Wallet or any Cardano wallet to access the AcreMint platform
                </p>
              </div>
              
              <div className="text-center group">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold group-hover:scale-110 transition-transform">
                  2
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Tokenize or Invest</h3>
                <p className="text-gray-300 leading-relaxed">
                  List your property for tokenization or invest in fractional ownership with ADA
                </p>
              </div>
              
              <div className="text-center group">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl font-bold group-hover:scale-110 transition-transform">
                  3
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Trade & Earn</h3>
                <p className="text-gray-300 leading-relaxed">
                  Trade your property tokens and earn passive income from property appreciation
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Revolutionize <span className="text-purple-400">Real Estate</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-10 leading-relaxed">
              Join the future of property investment on Cardano. Start with as little as 1 ADA.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/marketplace"
                className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-2xl hover:shadow-purple-500/25"
              >
                Start Investing
              </Link>
              <Link
                href="/dashboard"
                className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/30 text-purple-300 px-12 py-4 rounded-2xl font-bold text-lg hover:bg-slate-700/50 transition-all duration-300"
              >
                List Property
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
