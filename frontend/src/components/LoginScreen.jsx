import React, { useState } from 'react';
import axios from 'axios';
import { Eye, Mail, Lock, User, KeyRound, AlertCircle } from 'lucide-react';

export default function LoginScreen({ onLoginSuccess }) {
  const [mode, setMode] = useState('login'); // login, register, forgot, reset
  const [formData, setFormData] = useState({ name: '', email: '', password: '', token: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Auto-fill from URL if reset token is present
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');
    if (token) {
      setMode('reset');
      setFormData(prev => ({ ...prev, token }));
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (mode === 'login') {
        const res = await axios.post('http://localhost:3001/api/auth/login', {
          email: formData.email,
          password: formData.password
        });
        onLoginSuccess(res.data.token, res.data.user);
      } else if (mode === 'register') {
        const res = await axios.post('http://localhost:3001/api/auth/register', {
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        onLoginSuccess(res.data.token, res.data.user);
      } else if (mode === 'forgot') {
        await axios.post('http://localhost:3001/api/auth/forgot-password', {
          email: formData.email
        });
        setSuccess('If an account exists, a reset link has been sent to that email. (Check server logs in demo mode!)');
      } else if (mode === 'reset') {
        await axios.post('http://localhost:3001/api/auth/reset-password', {
          token: formData.token,
          newPassword: formData.password
        });
        setSuccess('Password has been reset successfully! You can now login.');
        setTimeout(() => setMode('login'), 3000);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-[#050308] overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#2EE6D6]/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#E94BD4]/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="w-full max-w-sm z-10 bg-[#0A0710]/80 backdrop-blur-xl border border-[#3A2E5C] rounded-2xl p-8 shadow-2xl relative">
        <div className="flex flex-col items-center mb-8">
          <Eye className="text-gold w-10 h-10 mb-3" />
          <h1 className="font-cinzel text-gold text-2xl tracking-[4px]">NEURALNEST</h1>
          <p className="font-cormorant italic text-[#6B5FB0] text-lg mt-1">
            {mode === 'login' ? 'Enter your mind space' : 
             mode === 'register' ? 'Begin your journey' : 
             mode === 'reset' ? 'Restore access' : 'Recover your path'}
          </p>
        </div>

        {error && (
          <div className="bg-[#E94BD4]/10 border border-[#E94BD4]/30 rounded-lg p-3 mb-6 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#E94BD4] mt-0.5 shrink-0" />
            <p className="font-space text-[10px] text-[#E94BD4] leading-relaxed">{error}</p>
          </div>
        )}

        {success && (
          <div className="bg-[#2EE6D6]/10 border border-[#2EE6D6]/30 rounded-lg p-3 mb-6 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-[#2EE6D6] mt-0.5 shrink-0" />
            <p className="font-space text-[10px] text-[#2EE6D6] leading-relaxed">{success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === 'register' && (
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B5FB0]" />
              <input 
                type="text" 
                name="name"
                required
                placeholder="Preferred Name" 
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-[#050308] border border-[#251D38] rounded-xl py-3 pl-10 pr-4 font-space text-xs text-[#F0EBFF] placeholder-[#6B5FB0] focus:outline-none focus:border-cyan transition-colors"
              />
            </div>
          )}

          {mode !== 'reset' && (
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B5FB0]" />
              <input 
                type="email" 
                name="email"
                required
                placeholder="Email Address" 
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-[#050308] border border-[#251D38] rounded-xl py-3 pl-10 pr-4 font-space text-xs text-[#F0EBFF] placeholder-[#6B5FB0] focus:outline-none focus:border-cyan transition-colors"
              />
            </div>
          )}

          {(mode === 'login' || mode === 'register' || mode === 'reset') && (
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B5FB0]" />
              <input 
                type="password" 
                name="password"
                required
                placeholder={mode === 'reset' ? 'New Password' : 'Password'}
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-[#050308] border border-[#251D38] rounded-xl py-3 pl-10 pr-4 font-space text-xs text-[#F0EBFF] placeholder-[#6B5FB0] focus:outline-none focus:border-cyan transition-colors"
              />
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-transparent border border-cyan text-cyan font-cinzel text-sm tracking-[2px] py-3 rounded-xl mt-2 hover:bg-cyan/10 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processing...' : 
             mode === 'login' ? 'SYNC' : 
             mode === 'register' ? 'INITIALIZE' : 
             mode === 'reset' ? 'RESET PASSWORD' : 'SEND LINK'}
          </button>
        </form>

        <div className="mt-6 flex flex-col items-center gap-3">
          {mode === 'login' ? (
            <>
              <button onClick={() => { setMode('forgot'); setError(''); setSuccess(''); }} className="font-space text-[10px] text-[#6B5FB0] hover:text-[#F0EBFF] transition-colors">
                Lost your key? (Forgot Password)
              </button>
              <button onClick={() => { setMode('register'); setError(''); setSuccess(''); }} className="font-space text-[10px] text-cyan hover:text-cyan/80 transition-colors">
                New mind? Initialize here.
              </button>
            </>
          ) : (
            <button onClick={() => { setMode('login'); setError(''); setSuccess(''); }} className="font-space text-[10px] text-[#6B5FB0] hover:text-[#F0EBFF] transition-colors">
              Return to synchronization
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
