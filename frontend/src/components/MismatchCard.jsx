import React from 'react';
import { Eye, Shield, Feather, Scan, Mic } from 'lucide-react';

export default function MismatchCard({ voiceEmotion, faceEmotion, voiceText, onDismiss, onReflect }) {
  // To avoid installing tabler-icons just for this, I'll use inline SVGs or Lucide icons matching the intent
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#050308]/90 backdrop-blur-sm p-4 motion-reduce:transition-none">
      <div 
        style={{
          width: '320px',
          background: '#0A0710',
          borderRadius: '32px',
          padding: '10px',
          border: '0.5px solid #3A2D20',
          boxShadow: '0 0 30px rgba(0,0,0,0.8)'
        }}
        className="animate-in fade-in zoom-in duration-500"
      >
        <div style={{
          background: '#0A0710',
          borderRadius: '24px',
          overflow: 'hidden',
          minHeight: '520px',
          position: 'relative',
          fontFamily: "'Space Mono', monospace"
        }}>
          
          <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(#1A1530 1px,transparent 1px),linear-gradient(90deg,#1A1530 1px,transparent 1px)',backgroundSize:'18px 18px',opacity:0.4, pointerEvents:'none'}}></div>
          <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 0%,rgba(201,162,77,0.08),transparent 60%)', pointerEvents:'none'}}></div>

          <div style={{position:'relative',display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 18px 0'}}>
            <span style={{color:'#D8C9A8',fontSize:'11px',letterSpacing:'1px'}}>AURA CHECK</span>
            <div style={{display:'flex',gap:'4px'}}>
               <div className="w-[3px] h-[3px] rounded-full bg-[#D8C9A8] opacity-50"></div>
               <div className="w-[3px] h-[3px] rounded-full bg-[#D8C9A8] opacity-50"></div>
               <div className="w-[3px] h-[3px] rounded-full bg-[#D8C9A8] opacity-50"></div>
            </div>
          </div>

          <div style={{position:'relative',textAlign:'center',padding:'18px 20px 0'}}>
            <p style={{color:'#C9A24D',fontSize:'12px',letterSpacing:'2.5px',margin:0, fontFamily:"'Cinzel Decorative', serif"}}>A DIVINATION IS CAST</p>
            <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'8px',margin:'10px 0 0'}}>
              <span style={{width:'30px',height:'1px',background:'linear-gradient(90deg,transparent,#C9A24D)'}}></span>
              <Eye className="w-[14px] h-[14px] text-[#C9A24D] animate-pulse" />
              <span style={{width:'30px',height:'1px',background:'linear-gradient(270deg,transparent,#C9A24D)'}}></span>
            </div>
          </div>

          <div style={{position:'relative',display:'flex',justifyContent:'center',gap:'16px',margin:'22px 0 6px'}}>
            
            <div style={{textAlign:'center'}}>
              <div style={{position:'relative',width:'80px',height:'80px',margin:'0 auto'}}>
                <div className="animate-pulse" style={{position:'absolute',inset:0,border:'1.5px solid #2EE6D6',borderRadius:'50%',opacity:0.4}}></div>
                <div style={{position:'absolute',inset:'6px',border:'1px dashed #C9A24D',borderRadius:'50%',opacity:0.4}}></div>
                <div style={{position:'absolute',inset:'12px',background:'#0A0710',border:'1.5px solid #2EE6D6',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 0 18px rgba(46,230,214,0.5)'}}>
                  <Mic className="w-[26px] h-[26px] text-[#2EE6D6]" />
                </div>
              </div>
              <p style={{fontFamily:"'Cinzel Decorative', serif",color:'#5FD8CC',fontSize:'9px',letterSpacing:'1.5px',margin:'12px 0 0',fontWeight:'bold'}}>THE VOICE SPAKE</p>
              <p style={{fontFamily:"'Cormorant Garamond', serif",color:'#F0EBFF',fontSize:'15px',margin:'4px 0 0', fontStyle: 'italic', padding:'0 10px'}}>{voiceText ? `"${voiceText}"` : `"${voiceEmotion}"`}</p>
            </div>

            <div style={{display:'flex',alignItems:'center',color:'#C9A24D',fontSize:'16px',paddingTop:'30px'}}>✦</div>

            <div style={{textAlign:'center'}}>
              <div style={{position:'relative',width:'80px',height:'80px',margin:'0 auto'}}>
                <div className="animate-pulse" style={{position:'absolute',inset:0,border:'1.5px solid #E94BD4',borderRadius:'50%',opacity:0.4}}></div>
                <div style={{position:'absolute',inset:'6px',border:'1px dashed #C9A24D',borderRadius:'50%',opacity:0.4}}></div>
                <div style={{position:'absolute',inset:'12px',background:'#0A0710',border:'1.5px solid #E94BD4',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 0 18px rgba(233,75,212,0.5)'}}>
                  <Scan className="w-[28px] h-[28px] text-[#E94BD4]" />
                </div>
              </div>
              <p style={{fontFamily:"'Cinzel Decorative', serif",color:'#E94BD4',fontSize:'9px',letterSpacing:'1.5px',margin:'12px 0 0',fontWeight:'bold'}}>THE VISAGE TOLD</p>
              <p style={{fontFamily:"'Cormorant Garamond', serif",color:'#F0EBFF',fontSize:'15px',margin:'4px 0 0', fontStyle: 'italic', padding:'0 10px'}}>{faceEmotion}</p>
            </div>

          </div>

          <div style={{position:'relative',margin:'22px 18px 0',padding:'1px',background:'linear-gradient(135deg,#C9A24D,#E94BD4,#2EE6D6)'}}>
            <div style={{background:'#0F0B17',padding:'5px'}}>
              <div style={{border:'1px solid #251D38',padding:'14px 16px',display:'flex',gap:'10px',alignItems:'flex-start'}}>
                <Feather className="w-[16px] h-[16px] text-[#C9A24D] mt-[2px] opacity-80" />
                <div>
                  <p style={{fontFamily:"'Cinzel Decorative', serif",color:'#C9A24D',fontSize:'9px',letterSpacing:'1.5px',margin:'0 0 6px',fontWeight:'bold'}}>A DISCORD IS REVEALED</p>
                  <p style={{fontFamily:"'Cormorant Garamond', serif",color:'#F0EBFF',fontSize:'14px',lineHeight:1.6,margin:0, fontStyle: 'italic'}}>Your words and your face tell different tales this night.</p>
                </div>
              </div>
            </div>
          </div>

          <div style={{position:'relative',margin:'16px 18px 0',display:'flex',alignItems:'center',justifyContent:'center',gap:'8px'}}>
            <span style={{width:'18px',height:'1px',background:'linear-gradient(90deg,transparent,#8A7A55)'}}></span>
            <Shield className="w-[11px] h-[11px] text-[#8A7A55]" />
            <p style={{color:'#7A6F50',fontSize:'8px',letterSpacing:'1px',margin:0}}>SEALED ON-DEVICE · NO LIKENESS KEPT</p>
            <span style={{width:'18px',height:'1px',background:'linear-gradient(270deg,transparent,#8A7A55)'}}></span>
          </div>

          <div style={{display:'flex',justifyContent:'center',gap:'10px',margin:'24px 18px 18px'}}>
            <button 
              onClick={onDismiss}
              style={{flex:1,background:'transparent',border:'1px solid #3A2E5C',color:'#9085C9',fontFamily:"'Cinzel Decorative',serif",fontSize:'9px',letterSpacing:'1.5px',padding:'11px 0',borderRadius:'2px', cursor:'pointer'}}
              className="hover:bg-[#3A2E5C]/30 transition-colors"
            >
              DISMISS
            </button>
            <button 
              onClick={onReflect}
              style={{flex:1,background:'#2EE6D6',border:'none',color:'#04342C',fontFamily:"'Cinzel Decorative',serif",fontSize:'9px',letterSpacing:'1.5px',padding:'11px 0',borderRadius:'2px', cursor:'pointer'}}
              className="hover:opacity-90 transition-opacity"
            >
              REFLECT
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
