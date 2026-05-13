'use client';
import { useEffect, useState } from 'react';
import { useAccount, useWalletClient } from 'wagmi';

export default function Home() {
  const [isMounted, setIsMounted] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'signing' | 'signed' | 'error'>('idle');

  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();

  const handleSign = async () => {
    if (!message.trim()) return;
    setStatus('signing');
    try {
      const signature = await walletClient?.signMessage({ message });
      console.log('Signature:', signature);
      setStatus('signed');
    } catch (err) {
      console.error('Signing failed:', err);
      setStatus('error');
    }
  };

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md space-y-4">

        {/* Wallet status */}
        <p className="text-xs text-gray-400 font-mono truncate text-center">
          {isConnected && address ? address : 'No wallet connected'}
        </p>

        {/* Message input */}
        <textarea
          value={message}
          onChange={(e) => { setMessage(e.target.value); setStatus('idle'); }}
          placeholder="Type a message to sign…"
          rows={4}
          className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:border-black focus:outline-none focus:ring-0 transition"
        />

        {/* Sign button */}
        <button
          onClick={handleSign}
          disabled={!isConnected || !message.trim() || status === 'signing'}
          className="w-full rounded-lg bg-black py-3 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {status === 'signing' ? 'Signing…' : status === 'signed' ? '✓ Signed' : 'Sign Message'}
        </button>

        {status === 'error' && (
          <p className="text-center text-xs text-red-500">Signing failed. Please try again.</p>
        )}
      </div>
    </div>
  );
}