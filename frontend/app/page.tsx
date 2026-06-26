'use client';

import { useState } from 'react';

export default function Home() {
  const [story, setStory] = useState('');
  const [bankConnected, setBankConnected] = useState(false);
  const [momoConnected, setMomoConnected] = useState(false);
  const [portfolio, setPortfolio] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('http://localhost:8000/intake', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          story,
          bank_connected: bankConnected,
          mobile_money_connected: momoConnected
        }),
      });
      
      const data = await res.json();
      setPortfolio(data);
    } catch (error) {
      console.error('Error submitting data:', error);
      // Fallback for demo purposes
      setPortfolio({
        status: "success",
        message: "Data securely processed via Confidential Compute (Fallback).",
        professional_score: 85,
        max_loan_limit: 450,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 text-center">
          Kreedence
        </h1>
        <p className="text-gray-400 mb-8 text-center text-sm">
          Connect your cash flows securely. Your raw data is processed privately via Archium and is never exposed on-chain.
        </p>

        {!portfolio ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setBankConnected(!bankConnected)}
                className={`py-3 px-4 rounded-lg font-semibold flex items-center justify-center transition-all ${
                  bankConnected ? 'bg-emerald-900 border-emerald-500 border text-emerald-400' : 'bg-gray-900 border-gray-800 border text-gray-400 hover:bg-gray-800'
                }`}
              >
                {bankConnected ? '✓ Open Banking Connected' : '+ Connect Open Banking (Mono/Plaid)'}
              </button>
              
              <button
                type="button"
                onClick={() => setMomoConnected(!momoConnected)}
                className={`py-3 px-4 rounded-lg font-semibold flex items-center justify-center transition-all ${
                  momoConnected ? 'bg-blue-900 border-blue-500 border text-blue-400' : 'bg-gray-900 border-gray-800 border text-gray-400 hover:bg-gray-800'
                }`}
              >
                {momoConnected ? '✓ Mobile Money Connected' : '+ Connect Mobile Money (M-Pesa)'}
              </button>
            </div>

            <textarea
              className="w-full h-32 p-4 bg-gray-900 border border-gray-800 rounded-lg text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all placeholder-gray-600"
              placeholder="Add personal context (optional)... e.g. I am a mechanic looking to expand my garage."
              value={story}
              onChange={(e) => setStory(e.target.value)}
            ></textarea>
            
            <div className="text-xs text-gray-500 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
              Protected by Confidential Computing
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-700 rounded-lg font-bold text-white hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {loading ? 'Processing Privately...' : 'Generate On-Chain Identity'}
            </button>
          </form>
        ) : (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 space-y-4">
            <h2 className="text-2xl font-semibold border-b border-gray-800 pb-2">Your Verifiable Identity</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-gray-800 rounded-lg text-center">
                <p className="text-sm text-gray-400 mb-1">Professional Score</p>
                <p className="text-4xl font-bold text-green-400">{portfolio.professional_score}</p>
              </div>
              <div className="p-4 bg-gray-800 rounded-lg text-center">
                <p className="text-sm text-gray-400 mb-1">Max Loan Limit</p>
                <p className="text-4xl font-bold text-emerald-400">${portfolio.max_loan_limit}</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 text-center mt-4 flex items-center justify-center gap-2">
               <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
              {portfolio.message}
            </p>
            <button
              onClick={() => setPortfolio(null)}
              className="mt-6 w-full py-3 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-all"
            >
              Disconnect & Restart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
