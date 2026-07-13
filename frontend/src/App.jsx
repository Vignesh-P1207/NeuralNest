import React, { useState, useEffect } from 'react';
import { Eye, Signal, Wifi, Battery, Share2, BarChart2, Clock, Settings } from 'lucide-react';
import axios from 'axios';
import GraphMap from './components/GraphMap';
import CheckInPanel from './components/CheckInPanel';
import InsightCard from './components/InsightCard';
import HistoryLog from './components/HistoryLog';
import LoginScreen from './components/LoginScreen';

function App() {
  const [activeTab, setActiveTab] = useState('map');
  const [insight, setInsight] = useState(null);
  const [metrics, setMetrics] = useState({ totalLogs: 0, stressPercent: 0, restPercent: 0, avgSleep: 0 });
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [token, setToken] = useState(localStorage.getItem('neuralnest_token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('neuralnest_user')) || null);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const handleLoginSuccess = (newToken, newUser) => {
    localStorage.setItem('neuralnest_token', newToken);
    localStorage.setItem('neuralnest_user', JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('neuralnest_token');
    localStorage.removeItem('neuralnest_user');
    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    if (!token) return;
    const fetchData = async () => {
      try {
        const [resInsight, resMetrics] = await Promise.all([
          axios.get('http://localhost:3001/api/insights'),
          axios.get('http://localhost:3001/api/data-insights')
        ]);
        setInsight(resInsight.data.pattern);
        setMetrics(resMetrics.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [refreshTrigger, token]);

  const handleCheckInComplete = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  if (!token) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="w-full max-w-[400px] mx-auto relative bg-[#0A0710] min-h-[100dvh] flex flex-col shadow-2xl overflow-hidden">
      
      {/* Background Layers */}
      <div className="absolute inset-0 tech-grid pointer-events-none"></div>
      <div className="absolute inset-0 radial-glow pointer-events-none"></div>

      {/* Top Bar - Phone Status Mock */}
      <div className="relative flex justify-between items-center px-[24px] pt-[18px] z-10 pointer-events-none">
        <span style={{fontFamily:"'Space Mono', monospace"}} className="text-[#C9A24D]/80 text-[11px] tracking-[1.5px] drop-shadow-[0_0_5px_rgba(201,162,77,0.3)]">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
        <div className="flex gap-[6px] opacity-80 drop-shadow-[0_0_5px_rgba(201,162,77,0.3)]">
          <Signal className="text-[#C9A24D] w-[14px] h-[14px]" />
          <Wifi className="text-[#C9A24D] w-[14px] h-[14px]" />
          <Battery className="text-[#C9A24D] w-[14px] h-[14px]" />
        </div>
      </div>

      {/* Header */}
      <div className="relative text-center px-[20px] pt-[24px] z-10 animate-in fade-in slide-in-from-top-4 duration-700">
        <p style={{fontFamily:"'Cinzel Decorative', serif"}} className="text-[#C9A24D] text-[16px] tracking-[5px] m-0 drop-shadow-[0_0_12px_rgba(201,162,77,0.5)]">NEURALNEST</p>
        
        <div className="flex items-center justify-center gap-[12px] my-[10px]">
          <span className="w-[30px] h-[1px] bg-gradient-to-r from-transparent via-[#C9A24D]/50 to-[#C9A24D] shadow-[0_0_8px_rgba(201,162,77,0.8)]"></span>
          <div className="relative">
            <div className="absolute inset-0 bg-[#C9A24D] blur-[8px] opacity-40 rounded-full"></div>
            <Eye className="text-[#C9A24D] w-[16px] h-[16px] relative z-10" />
          </div>
          <span className="w-[30px] h-[1px] bg-gradient-to-l from-transparent via-[#C9A24D]/50 to-[#C9A24D] shadow-[0_0_8px_rgba(201,162,77,0.8)]"></span>
        </div>
        
        <p style={{fontFamily:"'Cormorant Garamond', serif"}} className="italic text-[#F0EBFF] text-[20px] mt-[12px] drop-shadow-[0_0_8px_rgba(240,235,255,0.3)]">
          how fares your mind tonight, {user?.username || 'Traveler'}?
        </p>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative z-10 overflow-y-auto overflow-x-hidden pb-[100px] custom-scrollbar">
        {activeTab === 'map' && (
          <>
            <GraphMap refreshTrigger={refreshTrigger} />
            <InsightCard pattern={insight} />
            <CheckInPanel onCheckInComplete={handleCheckInComplete} />
          </>
        )}
        
        {activeTab === 'data' && (
          <div className="flex flex-col gap-5 p-6 z-10 mt-2 animate-in fade-in zoom-in-95 duration-500">
            <h2 style={{fontFamily:"'Cinzel Decorative', serif"}} className="text-gold text-[14px] tracking-[3px] text-center mb-1 drop-shadow-[0_0_8px_rgba(201,162,77,0.4)]">MIND METRICS</h2>
            
            <div className="bg-[#0A0710]/90 border border-[#2EE6D6]/30 rounded-2xl p-5 relative overflow-hidden shadow-[0_0_20px_rgba(46,230,214,0.1)] group hover:shadow-[0_0_25px_rgba(46,230,214,0.2)] transition-shadow">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#2EE6D6]/20 rounded-full blur-[40px] -mr-16 -mt-16 group-hover:bg-[#2EE6D6]/30 transition-colors"></div>
              <p style={{fontFamily:"'Space Mono', monospace"}} className="text-[10px] text-[#2EE6D6] uppercase tracking-[0.2em] mb-2 font-bold">Dominant State</p>
              <p style={{fontFamily:"'Cormorant Garamond', serif"}} className="text-[32px] text-[#F0EBFF] italic leading-none">{metrics.avgSleep > 0 ? 'Calm Focus' : 'Gathering...'}</p>
              <p style={{fontFamily:"'Space Mono', monospace"}} className="text-[11px] text-[#6B5FB0] mt-3 opacity-90">Appeared in 42% of recent logs</p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-[#050308]/90 border border-[#2EE6D6]/20 p-5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_15px_rgba(46,230,214,0.05)]">
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#2EE6D6]/10 to-transparent"></div>
                <span style={{fontFamily:"'Cinzel Decorative', serif"}} className="text-4xl text-[#2EE6D6] z-10">{metrics.avgSleep}h</span>
                <span style={{fontFamily:"'Space Mono', monospace"}} className="text-[9px] uppercase tracking-widest text-[#6B5FB0] mt-2 z-10 font-bold">Avg Sleep</span>
              </div>
              <div className="bg-[#050308]/90 border border-[#E94BD4]/20 p-5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_15px_rgba(233,75,212,0.05)]">
                <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#E94BD4]/10 to-transparent"></div>
                <span style={{fontFamily:"'Cinzel Decorative', serif"}} className="text-4xl text-[#E94BD4] z-10">{metrics.totalLogs}</span>
                <span style={{fontFamily:"'Space Mono', monospace"}} className="text-[9px] uppercase tracking-widest text-[#6B5FB0] mt-2 z-10 font-bold">Total Logs</span>
              </div>
            </div>

            <div className="bg-[#050308]/90 border border-[#C9A24D]/30 p-5 rounded-2xl mt-1 shadow-[0_0_15px_rgba(201,162,77,0.05)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,rgba(201,162,77,0.05),transparent_50%)] pointer-events-none"></div>
              <h3 style={{fontFamily:"'Cinzel Decorative', serif"}} className="text-[#C9A24D] text-[13px] tracking-widest mb-5 flex items-center justify-between drop-shadow-[0_0_5px_rgba(201,162,77,0.3)]">
                Energy Distribution <BarChart2 className="w-4 h-4 text-[#C9A24D]/60"/>
              </h3>
              <div className="space-y-5 relative z-10">
                <div>
                  <div style={{fontFamily:"'Space Mono', monospace"}} className="flex justify-between text-[10px] text-[#6B5FB0] mb-2 font-bold uppercase tracking-wider">
                    <span>Stress Indicators</span>
                    <span className="text-[#E94BD4] drop-shadow-[0_0_5px_rgba(233,75,212,0.8)]">{metrics.stressPercent}%</span>
                  </div>
                  <div className="w-full bg-[#0A0710] rounded-full h-1.5 border border-[#251D38] overflow-hidden">
                    <div className="bg-gradient-to-r from-[#E94BD4]/40 to-[#E94BD4] h-1.5 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(233,75,212,0.8)]" style={{ width: `${metrics.stressPercent}%` }}></div>
                  </div>
                </div>
                <div>
                  <div style={{fontFamily:"'Space Mono', monospace"}} className="flex justify-between text-[10px] text-[#6B5FB0] mb-2 font-bold uppercase tracking-wider">
                    <span>Restorative State</span>
                    <span className="text-[#2EE6D6] drop-shadow-[0_0_5px_rgba(46,230,214,0.8)]">{metrics.restPercent}%</span>
                  </div>
                  <div className="w-full bg-[#0A0710] rounded-full h-1.5 border border-[#251D38] overflow-hidden">
                    <div className="bg-gradient-to-r from-[#2EE6D6]/40 to-[#2EE6D6] h-1.5 rounded-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(46,230,214,0.8)]" style={{ width: `${metrics.restPercent}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'log' && (
          <HistoryLog refreshTrigger={refreshTrigger} />
        )}

        {activeTab === 'sys' && (
          <div className="flex flex-col gap-4 p-6 z-10 mt-4 animate-in fade-in">
            <h2 className="font-cinzel text-gold text-[13px] tracking-[2px] text-center mb-2">SYSTEM LINK</h2>
            
            <div className="flex flex-col items-center justify-center py-6 border-b border-[#251D38]">
              <div className="w-16 h-16 rounded-full border border-gold flex items-center justify-center bg-[#0A0710] shadow-[0_0_15px_rgba(201,162,77,0.2)]">
                <span className="font-cinzel text-gold text-2xl">{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
              </div>
              <p className="font-cormorant italic text-[#F0EBFF] text-xl mt-4">{user?.name}'s Grimoire</p>
              <p className="font-space text-xs text-[#6B5FB0] mt-1">{user?.email}</p>
              
              <button onClick={handleLogout} className="mt-4 border border-[#E94BD4] text-[#E94BD4] font-space text-[10px] uppercase tracking-widest px-4 py-1.5 rounded-full hover:bg-[#E94BD4]/10 transition-colors">
                Disconnect
              </button>
            </div>

            <div className="flex flex-col gap-3 mt-4">
              <div className="flex justify-between items-center bg-[#0A0710] border border-[#3A2E5C] p-3 rounded-lg">
                <span className="font-space text-xs text-[#6B5FB0]">Cognitive DB</span>
                <span className="font-space text-xs text-[#2EE6D6]">Neo4j Aura (Active)</span>
              </div>
              <div className="flex justify-between items-center bg-[#0A0710] border border-[#3A2E5C] p-3 rounded-lg">
                <span className="font-space text-xs text-[#6B5FB0]">Speech Engine</span>
                <span className="font-space text-xs text-[#2EE6D6]">Sarvam AI Saaras:v3</span>
              </div>
              <div className="flex justify-between items-center bg-[#0A0710] border border-[#3A2E5C] p-3 rounded-lg">
                <span className="font-space text-xs text-[#6B5FB0]">Privacy Protocol</span>
                <span className="font-space text-xs text-gold">Encrypted</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-[90%] max-w-[320px] z-50">
        <div className="flex justify-around items-center py-3 px-2 bg-[#0A0710]/70 backdrop-blur-md border border-[#3A2E5C]/50 rounded-full shadow-[0_0_30px_rgba(46,230,214,0.05)] relative overflow-hidden">
          {/* Subtle inner glow for the pill */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-transparent to-magenta/5 pointer-events-none"></div>

          <button onClick={() => setActiveTab('map')} className="relative flex flex-col items-center group w-16">
            <Share2 className={`w-[20px] h-[20px] transition-all duration-300 ${activeTab === 'map' ? 'text-[#2EE6D6] drop-shadow-[0_0_8px_rgba(46,230,214,0.8)] scale-110' : 'text-[#6B5FB0] group-hover:text-[#F0EBFF]'}`} />
            {activeTab === 'map' && <span className="absolute -bottom-[14px] w-1 h-1 rounded-full bg-[#2EE6D6] shadow-[0_0_8px_rgba(46,230,214,1)]"></span>}
          </button>

          <button onClick={() => setActiveTab('data')} className="relative flex flex-col items-center group w-16">
            <BarChart2 className={`w-[20px] h-[20px] transition-all duration-300 ${activeTab === 'data' ? 'text-[#2EE6D6] drop-shadow-[0_0_8px_rgba(46,230,214,0.8)] scale-110' : 'text-[#6B5FB0] group-hover:text-[#F0EBFF]'}`} />
            {activeTab === 'data' && <span className="absolute -bottom-[14px] w-1 h-1 rounded-full bg-[#2EE6D6] shadow-[0_0_8px_rgba(46,230,214,1)]"></span>}
          </button>

          <button onClick={() => setActiveTab('log')} className="relative flex flex-col items-center group w-16">
            <Clock className={`w-[20px] h-[20px] transition-all duration-300 ${activeTab === 'log' ? 'text-[#E94BD4] drop-shadow-[0_0_8px_rgba(233,75,212,0.8)] scale-110' : 'text-[#6B5FB0] group-hover:text-[#F0EBFF]'}`} />
            {activeTab === 'log' && <span className="absolute -bottom-[14px] w-1 h-1 rounded-full bg-[#E94BD4] shadow-[0_0_8px_rgba(233,75,212,1)]"></span>}
          </button>

          <button onClick={() => setActiveTab('sys')} className="relative flex flex-col items-center group w-16">
            <Settings className={`w-[20px] h-[20px] transition-all duration-300 ${activeTab === 'sys' ? 'text-[#C9A24D] drop-shadow-[0_0_8px_rgba(201,162,77,0.8)] scale-110' : 'text-[#6B5FB0] group-hover:text-[#F0EBFF]'}`} />
            {activeTab === 'sys' && <span className="absolute -bottom-[14px] w-1 h-1 rounded-full bg-[#C9A24D] shadow-[0_0_8px_rgba(201,162,77,1)]"></span>}
          </button>
        </div>
      </div>

    </div>
  );
}

export default App;
