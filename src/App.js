import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════
// SAVE / LOAD
// ═══════════════════════════════════════════════════════
const SAVE_KEY = "supercar_save_v1";
const loadSave = () => {
  try {
    const d = localStorage.getItem(SAVE_KEY);
    return d ? JSON.parse(d) : null;
  } catch { return null; }
};
const writeSave = (data) => {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch {}
};

// ═══════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════
const MISSIONS = [
  { id:1,  name:"Engine Repair",    icon:"⚙️",  reward:"🔧", color:"#FF6B00", dark:"#C45200",
    word:"ENGINE",  wordKR:"엔진",
    sentence:"I will fix the big engine!",
    sentenceKR:"나는 큰 엔진을 고칠 거야!",
    quiz:{ q:"What makes the car go?", a:"Engine", choices:["Engine","Wing","Fin"] },
    guide:"Hey [Name]! The engine is broken! Say ENGINE to fix it!",
    guideKR:"[이름]아! 엔진이 고장났어! ENGINE이라고 말해서 고쳐봐!",
  },
  { id:2,  name:"Body Paint",       icon:"🎨",  reward:"🎨", color:"#FF3B3B", dark:"#C0392B",
    word:"RED",     wordKR:"빨간색",
    sentence:"The car is shiny red!",
    sentenceKR:"차가 반짝반짝 빨간색이야!",
    quiz:{ q:"What color is a fire truck?", a:"Red", choices:["Blue","Red","Green"] },
    guide:"[Name], let's paint the car! What color? Say RED!",
    guideKR:"[이름]아, 차를 칠해보자! 무슨 색? RED라고 말해봐!",
  },
  { id:3,  name:"Wheel Check",      icon:"🛞",  reward:"🛞", color:"#4ECDC4", dark:"#2EA89F",
    word:"WHEEL",   wordKR:"바퀴",
    sentence:"Put the big wheel on the car!",
    sentenceKR:"큰 바퀴를 차에 달아봐!",
    quiz:{ q:"What shape is a wheel?", a:"Round", choices:["Square","Round","Star"] },
    guide:"[Name]! No wheels, no racing! Say WHEEL!",
    guideKR:"[이름]아! 바퀴 없이 달릴 수 없어! WHEEL이라고 말해!",
  },
  { id:4,  name:"Night Lights",     icon:"💡",  reward:"💡", color:"#FFD600", dark:"#C8A800",
    word:"LIGHT",   wordKR:"빛",
    sentence:"Turn the bright light on!",
    sentenceKR:"밝은 빛을 켜봐!",
    quiz:{ q:"What helps you see in the dark?", a:"Light", choices:["Light","Seat","Door"] },
    guide:"It's dark, [Name]! Turn on the LIGHT!",
    guideKR:"어두워, [이름]아! LIGHT를 켜봐!",
  },
  { id:5,  name:"Window Clean",     icon:"🪟",  reward:"🪟", color:"#74B9FF", dark:"#0984E3",
    word:"WINDOW",  wordKR:"창문",
    sentence:"Clean the big clear window!",
    sentenceKR:"크고 맑은 창문을 닦아봐!",
    quiz:{ q:"What do you look through?", a:"Window", choices:["Door","Wheel","Window"] },
    guide:"[Name], the window is dirty! Say WINDOW!",
    guideKR:"[이름]아, 창문이 더러워! WINDOW라고 말해!",
  },
  { id:6,  name:"Door Install",     icon:"🚪",  reward:"🚪", color:"#A855F7", dark:"#7C3AED",
    word:"DOOR",    wordKR:"문",
    sentence:"Open the big door wide!",
    sentenceKR:"큰 문을 활짝 열어봐!",
    quiz:{ q:"How do you get in a car?", a:"Door", choices:["Window","Door","Roof"] },
    guide:"[Name]! We need a door! Say DOOR!",
    guideKR:"[이름]아! 문이 필요해! DOOR라고 말해!",
  },
  { id:7,  name:"Fuel Up",          icon:"⛽",  reward:"⛽", color:"#1DB954", dark:"#158040",
    word:"FUEL",    wordKR:"연료",
    sentence:"Fill the tank under the car!",
    sentenceKR:"차 아래 탱크를 가득 채워봐!",
    quiz:{ q:"Where is the fuel tank?", a:"Under", choices:["Over","Under","Beside"] },
    guide:"[Name]! The car needs fuel! Say FUEL!",
    guideKR:"[이름]아! 차에 연료가 필요해! FUEL이라고 말해!",
  },
  { id:8,  name:"Seat Setup",       icon:"🪑",  reward:"🪑", color:"#FD79A8", dark:"#E84393",
    word:"SEAT",    wordKR:"좌석",
    sentence:"Put the soft seat in the car!",
    sentenceKR:"부드러운 좌석을 차 안에 넣어봐!",
    quiz:{ q:"Where does the driver sit?", a:"Seat", choices:["Hood","Seat","Trunk"] },
    guide:"[Name], the driver needs a comfy seat! Say SEAT!",
    guideKR:"[이름]아, 운전자에게 편한 좌석이 필요해! SEAT라고 말해!",
  },
  { id:9,  name:"Race Ready",       icon:"🏁",  reward:"🏁", color:"#FDCB6E", dark:"#E0A800",
    word:"FAST",    wordKR:"빠른",
    sentence:"The car is ready to go fast!",
    sentenceKR:"차가 빠르게 달릴 준비가 됐어!",
    quiz:{ q:"What does a racing car do?", a:"Fast", choices:["Slow","Fast","Stop"] },
    guide:"[Name]! Almost there! The car goes FAST! Say it!",
    guideKR:"[이름]아! 거의 다 됐어! 차가 FAST하게 달려! 말해봐!",
  },
  { id:10, name:"Galaxy Grand Prix", icon:"🏆", reward:"🏆", color:"#FFD600", dark:"#FFA500",
    word:"WIN",     wordKR:"이겨",
    sentence:"I will speed up and WIN!",
    sentenceKR:"나는 속도를 올려서 이길 거야!",
    quiz:{ q:"What does the champion do?", a:"Win", choices:["Lose","Win","Stop"] },
    guide:"[Name]! This is it! The GALAXY GRAND PRIX! Say WIN!",
    guideKR:"[이름]아! 드디어야! 갤럭시 그랑프리! WIN이라고 외쳐!",
  },
];

const STORY = [
  { emoji:"🔍", accent:"#FF3B3B", bg:"#0d0d2b",
    text:(n)=>`${n} is a brave engineer. One day, ${n} finds a broken red car!` },
  { emoji:"⚙️", accent:"#FF6B00", bg:"#0f1a3c",
    text:(n)=>`"The engine is broken!" says ${n}. With magic English, ${n} shouts: "Fix the ENGINE!"` },
  { emoji:"🛞", accent:"#4ECDC4", bg:"#0a2a1a",
    text:(n)=>`BOOM! The WHEEL glows round and bright. ${n} puts the big wheel on the car!` },
  { emoji:"🚗", accent:"#FFD600", bg:"#2a0a00",
    text:(n)=>`The red car roars to life! "${n}, go FAST!" VROOM! It zooms down the track!` },
  { emoji:"🏆", accent:"#FFD600", bg:"#2a1a00",
    text:(n)=>`${n} wins the race! "I am the Champion!" Everyone cheers for the BEST engineer!` },
];

const CAR_COLORS = [
  { name:"Red",    hex:"#FF3B3B", dark:"#C0392B" },
  { name:"Blue",   hex:"#2B7FFF", dark:"#1A5CC0" },
  { name:"Yellow", hex:"#FFD600", dark:"#C8A800" },
  { name:"Green",  hex:"#1DB954", dark:"#158040" },
  { name:"Purple", hex:"#A855F7", dark:"#7C3AED" },
  { name:"Orange", hex:"#FF6B00", dark:"#CC5500" },
];

// ═══════════════════════════════════════════════════════
// SPEECH & AUDIO
// ═══════════════════════════════════════════════════════
const speak = (text, rate=0.82, pitch=1.15) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = rate; u.pitch = pitch; u.volume = 1;
  const voices = window.speechSynthesis.getVoices();
  const v = voices.find(v=>v.lang.startsWith("en")&&v.name.toLowerCase().includes("google"))
         || voices.find(v=>v.lang.startsWith("en")) || voices[0];
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
};

const useAudio = () => {
  const ctx = useRef(null);
  const gc = () => {
    if (!ctx.current) ctx.current = new (window.AudioContext||window.webkitAudioContext)();
    if (ctx.current.state==="suspended") ctx.current.resume();
    return ctx.current;
  };
  const tone = (f,d,t="sine",v=0.25) => {
    try {
      const c=gc(), o=c.createOscillator(), g=c.createGain();
      o.connect(g); g.connect(c.destination);
      o.type=t; o.frequency.value=f;
      g.gain.setValueAtTime(v,c.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);
      o.start(); o.stop(c.currentTime+d);
    } catch{}
  };
  return {
    vroom: ()=>{ tone(80,0.7,"sawtooth",0.4); setTimeout(()=>tone(110,0.5,"sawtooth",0.3),250); },
    yay:   ()=>{ [523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,0.18,"sine",0.25),i*90)); },
    nope:  ()=>{ tone(220,0.25,"square",0.2); setTimeout(()=>tone(160,0.25,"square",0.2),140); },
    tap:   ()=>  tone(700,0.05,"sine",0.12),
  };
};

// ═══════════════════════════════════════════════════════
// CONFETTI
// ═══════════════════════════════════════════════════════
const CONF_COLORS = ["#FF6B00","#FFD600","#FF3B3B","#4ECDC4","#A855F7","#1DB954","#fff","#FD79A8"];
function Confetti({ active }) {
  if (!active) return null;
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:999,overflow:"hidden"}}>
      {Array.from({length:60},(_,i)=>(
        <div key={i} style={{
          position:"absolute",
          left:`${Math.random()*100}%`, top:"-24px",
          width:`${7+Math.random()*11}px`, height:`${7+Math.random()*11}px`,
          borderRadius: i%3===0?"50%":i%3===1?"3px":"0%",
          background:CONF_COLORS[Math.floor(Math.random()*CONF_COLORS.length)],
          animation:`sc-fall ${1.4+Math.random()*2}s ease-in forwards`,
          animationDelay:`${Math.random()*0.7}s`,
          transform:`rotate(${Math.random()*360}deg)`,
        }}/>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// CAR SVG
// ═══════════════════════════════════════════════════════
function Car({ color="#FF3B3B", dark="#C0392B", engineOn, lightOn, bounce, shake }) {
  return (
    <svg viewBox="0 0 340 170" style={{
      width:"100%", maxWidth:400,
      filter:`drop-shadow(0 10px 28px ${color}55)`,
      animation: shake?"sc-shake 0.5s ease" : bounce?"sc-bounce 0.4s ease infinite alternate" : "none",
      transition:"filter 0.5s",
    }}>
      <ellipse cx="170" cy="163" rx="140" ry="10" fill="rgba(0,0,0,0.25)"/>
      <rect x="22" y="84" width="296" height="63" rx="18" fill={color} style={{transition:"fill 0.5s"}}/>
      <path d="M86 84 Q100 36 170 30 Q240 36 254 84 Z" fill={dark} style={{transition:"fill 0.5s"}}/>
      <path d="M100 83 Q112 44 170 38 Q228 44 240 83 Z"
        fill={lightOn?"#c8f0ff":"#b0daf0"} opacity="0.92"
        style={{filter:lightOn?"drop-shadow(0 0 10px #aaf)":"none",transition:"all 0.4s"}}/>
      <line x1="166" y1="84" x2="166" y2="145" stroke={dark} strokeWidth="3"/>
      <rect x="24" y="107" width="292" height="6" rx="3" fill={dark} opacity="0.28"/>
      {/* Headlight */}
      <ellipse cx="305" cy="100" rx="19" ry="11"
        fill={lightOn?"#FFD600":"#FFE88A"}
        style={{filter:lightOn?"drop-shadow(0 0 18px #FFD600)":"none",transition:"all 0.4s"}}/>
      <ellipse cx="305" cy="100" rx="10" ry="6" fill={lightOn?"#fff":"#FFF8DC"}/>
      {lightOn && <>
        <line x1="320" y1="91" x2="356" y2="72" stroke="#FFD60060" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="322" y1="100" x2="360" y2="100" stroke="#FFD60060" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="320" y1="109" x2="356" y2="128" stroke="#FFD60060" strokeWidth="2.5" strokeLinecap="round"/>
      </>}
      {/* Rear light */}
      <ellipse cx="32" cy="100" rx="14" ry="8" fill="#FF3B3B" opacity="0.9"/>
      <ellipse cx="32" cy="100" rx="7" ry="4" fill="#FF7070"/>
      <rect x="42" y="142" width="256" height="7" rx="3.5" fill={dark} opacity="0.35"/>
      {/* Wheels */}
      {[90,250].map((cx,i)=>(
        <g key={i} style={{
          transformOrigin:`${cx}px 150px`,
          animation: engineOn||bounce ? "sc-wheel 0.45s linear infinite" : "none",
        }}>
          <circle cx={cx} cy={150} r={24} fill="#161616"/>
          <circle cx={cx} cy={150} r={16} fill="#2a2a2a"/>
          <circle cx={cx} cy={150} r={7} fill="#aaa"/>
          {[0,60,120,180,240,300].map(a=>(
            <line key={a}
              x1={cx+8*Math.cos(a*Math.PI/180)} y1={150+8*Math.sin(a*Math.PI/180)}
              x2={cx+14*Math.cos(a*Math.PI/180)} y2={150+14*Math.sin(a*Math.PI/180)}
              stroke="#555" strokeWidth="3"/>
          ))}
        </g>
      ))}
      {/* Engine glow */}
      {engineOn && (
        <g style={{animation:"sc-pulse 0.5s ease infinite alternate"}}>
          <circle cx="170" cy="107" r="13" fill="none" stroke="#FF6B00" strokeWidth="2.5" opacity="0.9"/>
          <circle cx="170" cy="107" r="6" fill="#FF6B00"/>
          <circle cx="170" cy="107" r="2.5" fill="#fff"/>
        </g>
      )}
    </svg>
  );
}

// ═══════════════════════════════════════════════════════
// STARS BG
// ═══════════════════════════════════════════════════════
const STARS = Array.from({length:50},()=>({
  l:Math.random()*100, t:Math.random()*100,
  s:Math.random()>0.85?3:2,
  o:0.15+Math.random()*0.55,
  d:2+Math.random()*3, delay:Math.random()*4,
}));
function Stars() {
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>
      {STARS.map((s,i)=>(
        <div key={i} style={{
          position:"absolute", left:`${s.l}%`, top:`${s.t}%`,
          width:s.s, height:s.s, borderRadius:"50%", background:"#fff",
          opacity:s.o, animation:`sc-twinkle ${s.d}s ease-in-out infinite`,
          animationDelay:`${s.delay}s`,
        }}/>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SPLASH SCREEN
// ═══════════════════════════════════════════════════════
function Splash({ onStart }) {
  const [name, setName] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(()=>{ setTimeout(()=>setReady(true),200); },[]);

  return (
    <div style={{
      minHeight:"100vh", display:"flex", flexDirection:"column",
      alignItems:"center", justifyContent:"center",
      background:"radial-gradient(ellipse at 40% 40%,#0d0d2b,#050510)",
      padding:24, textAlign:"center", position:"relative", overflow:"hidden",
    }}>
      <Stars/>
      <div style={{
        position:"relative", zIndex:1,
        opacity:ready?1:0, transform:ready?"translateY(0)":"translateY(24px)",
        transition:"all 0.7s ease", maxWidth:400, width:"100%",
      }}>
        <div style={{fontSize:96, animation:"sc-float 3s ease-in-out infinite", marginBottom:8}}>🏎️</div>
        <div style={{
          fontFamily:"'Fredoka One',cursive",
          fontSize:"clamp(36px,10vw,60px)",
          background:"linear-gradient(135deg,#FFD600 0%,#FF6B00 55%,#FF3B3B 100%)",
          WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          lineHeight:1.05, marginBottom:8,
        }}>Super Car<br/>Adventure</div>
        <div style={{color:"#8899cc", fontSize:16, fontWeight:800, marginBottom:36, letterSpacing:2}}>
          영어를 말하면 차가 달린다! 🚀
        </div>

        {/* Name input */}
        <div style={{marginBottom:28}}>
          <div style={{
            color:"#FFD600", fontFamily:"'Fredoka One',cursive",
            fontSize:20, marginBottom:12,
          }}>👷 엔지니어 이름이 뭐야?</div>
          <input
            value={name}
            onChange={e=>setName(e.target.value)}
            placeholder="내 이름은..."
            maxLength={8}
            style={{
              background:"rgba(255,255,255,0.07)",
              border:"2px solid rgba(255,214,0,0.35)",
              borderRadius:20, padding:"16px 22px",
              color:"#fff", fontSize:24,
              fontFamily:"'Fredoka One',cursive",
              width:"100%", outline:"none", textAlign:"center",
              backdropFilter:"blur(8px)",
            }}
          />
        </div>

        <button
          onClick={()=>name.trim() && onStart(name.trim())}
          style={{
            background: name.trim()
              ? "linear-gradient(135deg,#FFD600,#FF6B00)"
              : "rgba(255,255,255,0.1)",
            border:"none", borderRadius:60, padding:"20px 0",
            fontFamily:"'Fredoka One',cursive", fontSize:26,
            color: name.trim()?"#000":"#555",
            cursor: name.trim()?"pointer":"not-allowed",
            width:"100%", boxShadow: name.trim()?"0 8px 32px rgba(255,200,0,0.45)":"none",
            transition:"all 0.3s",
          }}>
          {name.trim() ? `🚀 출발! Let's Go, ${name}!` : "이름을 입력해줘 👆"}
        </button>
        <div style={{color:"#334", fontSize:13, marginTop:20, fontWeight:700}}>
          10 Missions · Voice · Story · Rewards
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MISSION MAP
// ═══════════════════════════════════════════════════════
function Map({ name, completed, score, onSelect }) {
  const current = MISSIONS.findIndex(m=>!completed.has(m.id));
  return (
    <div style={{
      minHeight:"100vh", position:"relative",
      background:"radial-gradient(ellipse at 20% 20%,#0a0a1f,#050510)",
      padding:"20px 16px 100px",
    }}>
      <Stars/>
      <div style={{position:"relative",zIndex:1}}>
        {/* Header */}
        <div style={{textAlign:"center", marginBottom:20}}>
          <div style={{
            fontFamily:"'Fredoka One',cursive",
            fontSize:"clamp(24px,7vw,36px)",
            background:"linear-gradient(135deg,#FFD600,#FF6B00)",
            WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
          }}>🗺️ Mission Map</div>
          <div style={{color:"#6677aa", fontSize:14, fontWeight:800, marginTop:4}}>
            Engineer {name} · ⭐ {score}pts · {completed.size}/10
          </div>
          {/* Progress */}
          <div style={{
            background:"rgba(255,255,255,0.07)", borderRadius:20,
            height:12, margin:"12px auto", maxWidth:320, overflow:"hidden",
          }}>
            <div style={{
              height:"100%", borderRadius:20,
              background:"linear-gradient(90deg,#FFD600,#FF6B00)",
              width:`${(completed.size/10)*100}%`,
              transition:"width 0.7s ease",
              boxShadow:"0 0 12px #FFD60080",
            }}/>
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display:"grid", gridTemplateColumns:"repeat(2,1fr)",
          gap:14, maxWidth:440, margin:"0 auto",
        }}>
          {MISSIONS.map((m,i)=>{
            const done = completed.has(m.id);
            const isCur = i===current;
            const locked = !done && !isCur;
            return (
              <button key={m.id}
                onClick={()=>!locked && onSelect(i)}
                style={{
                  background: done
                    ? `linear-gradient(135deg,${m.color}28,${m.color}12)`
                    : isCur
                    ? `linear-gradient(135deg,${m.color}20,${m.color}08)`
                    : "rgba(255,255,255,0.03)",
                  border:`2.5px solid ${done?m.color:isCur?m.color+"70":"rgba(255,255,255,0.07)"}`,
                  borderRadius:22, padding:"20px 12px",
                  cursor:locked?"not-allowed":"pointer",
                  opacity:locked?0.35:1,
                  textAlign:"center",
                  transition:"all 0.2s",
                  transform:isCur?"scale(1.05)":"scale(1)",
                  boxShadow:isCur?`0 0 24px ${m.color}40`:"none",
                  position:"relative",
                }}>
                {done && (
                  <div style={{
                    position:"absolute",top:-10,right:-10,
                    background:"#FFD600",color:"#000",
                    borderRadius:"50%",width:26,height:26,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:14,fontWeight:900,
                    boxShadow:"0 2px 8px rgba(0,0,0,0.4)",
                  }}>✓</div>
                )}
                {isCur && (
                  <div style={{
                    position:"absolute",top:-12,left:"50%",transform:"translateX(-50%)",
                    background:m.color, color:"#000",
                    borderRadius:20, padding:"3px 10px",
                    fontFamily:"'Fredoka One',cursive", fontSize:11,
                    whiteSpace:"nowrap",
                  }}>▶ NOW</div>
                )}
                <div style={{fontSize:40, marginBottom:8}}>
                  {done ? m.reward : locked ? "🔒" : m.icon}
                </div>
                <div style={{
                  fontFamily:"'Fredoka One',cursive", fontSize:15,
                  color:done?m.color:isCur?"#fff":"#555",
                }}>{m.name}</div>
                <div style={{
                  fontSize:12,fontWeight:800,
                  color:done?"#FFD600":isCur?m.color+"aa":"#444",
                  marginTop:4,
                }}>
                  {done?"DONE ✓":isCur?"TAP TO PLAY":"LOCKED"}
                </div>
              </button>
            );
          })}
        </div>

        {/* All done banner */}
        {completed.size===10 && (
          <div style={{
            maxWidth:440, margin:"24px auto 0",
            background:"linear-gradient(135deg,rgba(255,214,0,0.15),rgba(255,107,0,0.1))",
            border:"2px solid rgba(255,214,0,0.3)",
            borderRadius:20, padding:"18px",
            textAlign:"center",
          }}>
            <div style={{fontSize:40}}>🏆</div>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#FFD600",marginTop:6}}>
              {name}는 GALAXY CHAMPION!
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MISSION SCREEN  (2-phase: LEARN → QUIZ)
// ═══════════════════════════════════════════════════════
function Mission({ mission:m, name, onComplete, onBack }) {
  const [phase, setPhase] = useState("learn"); // learn | quiz
  const [quizResult, setQuizResult] = useState(null); // null | correct | wrong
  const [colorIdx, setColorIdx] = useState(0);
  const [engineOn, setEngineOn] = useState(false);
  const [lightOn, setLightOn] = useState(m.id===4);
  const [bounce, setBounce] = useState(false);
  const [shake, setShake] = useState(false);
  const [confetti, setConfetti] = useState(false);
  const [pop, setPop] = useState(null);
  const audio = useAudio();

  const carColor = CAR_COLORS[colorIdx];
  const guide = m.guide.replace("[Name]", name);
  const guideKR = m.guideKR.replace("[이름]", name);

  const showPop = (txt, color) => {
    setPop(null);
    setTimeout(()=>setPop({txt,color}),10);
    setTimeout(()=>setPop(null),1400);
  };

  // Speak guide on mount
  useEffect(()=>{
    setTimeout(()=>speak(guide, 0.82, 1.15), 400);
  }, []);

  const handleWordTap = () => {
    audio.tap();
    speak(m.word, 0.75, 1.2);
    showPop(m.word+"! 🔊", m.color);
  };

  const handleSentenceTap = () => {
    audio.tap();
    speak(m.sentence, 0.82, 1.1);
    showPop("Say it! 🗣️", "#FFD600");
  };

  const goToQuiz = () => {
    audio.tap();
    speak("Quiz time! Are you ready?", 0.85, 1.15);
    setPhase("quiz");
    setQuizResult(null);
  };

  const handleQuiz = (choice) => {
    if (quizResult) return;
    if (choice === m.quiz.a) {
      setQuizResult("correct");
      audio.yay();
      setEngineOn(true); setBounce(true);
      setShake(true); setTimeout(()=>setShake(false), 600);
      setConfetti(true); setTimeout(()=>setConfetti(false), 3200);
      showPop("CORRECT! 🎉", "#1DB954");
      speak(`Yes! ${m.quiz.a}! Amazing, ${name}!`, 0.85, 1.2);
      setTimeout(()=>{ onComplete(m.id); }, 2600);
    } else {
      setQuizResult("wrong");
      audio.nope();
      showPop("Try again! 😅", "#FF3B3B");
      speak("Oops! Try again!", 0.9, 1.1);
      setTimeout(()=>setQuizResult(null), 1100);
    }
  };

  const handleColorTap = (i) => {
    audio.vroom();
    setColorIdx(i);
    const c = CAR_COLORS[i];
    showPop(`${c.name}! 🎨`, c.hex);
    speak(`The car is ${c.name}!`, 0.85, 1.1);
  };

  return (
    <div style={{
      minHeight:"100vh", display:"flex", flexDirection:"column",
      background:`radial-gradient(ellipse at 30% 15%,${m.color}14,#060610 55%)`,
      color:"#fff", fontFamily:"'Nunito',sans-serif",
      padding:"16px 16px 32px", alignItems:"center",
      position:"relative", overflowX:"hidden",
    }}>
      <Confetti active={confetti}/>
      <Stars/>

      {/* Sound pop */}
      {pop && (
        <div style={{
          position:"fixed", top:"18%", left:"50%",
          transform:"translateX(-50%)",
          fontFamily:"'Fredoka One',cursive",
          fontSize:"clamp(30px,8vw,48px)",
          color:pop.color, textShadow:`0 0 28px ${pop.color}`,
          animation:"sc-pop 1.4s ease forwards",
          pointerEvents:"none", zIndex:500, whiteSpace:"nowrap",
        }}>{pop.txt}</div>
      )}

      {/* Top bar */}
      <div style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        width:"100%", maxWidth:440, marginBottom:14, position:"relative",zIndex:1,
      }}>
        <button onClick={onBack} style={{
          background:"rgba(255,255,255,0.07)",
          border:"1px solid rgba(255,255,255,0.1)",
          borderRadius:14, padding:"10px 18px",
          color:"#7788aa", fontWeight:900, fontSize:15, cursor:"pointer",
        }}>← 지도</button>
        <div style={{
          fontFamily:"'Fredoka One',cursive", fontSize:17,
          color:m.color, textShadow:`0 0 14px ${m.color}70`,
        }}>{m.icon} {m.name}</div>
        <div style={{
          background:`${m.color}20`, border:`1px solid ${m.color}40`,
          borderRadius:14, padding:"10px 16px",
          fontFamily:"'Fredoka One',cursive", fontSize:15, color:m.color,
        }}>{m.id}/10</div>
      </div>

      {/* Car */}
      <div style={{
        width:"100%", maxWidth:440, marginBottom:18, position:"relative",zIndex:1,
        background:`linear-gradient(135deg,${m.color}12,rgba(255,255,255,0.02))`,
        borderRadius:26, padding:"20px 16px 10px",
        border:`1px solid ${m.color}25`,
        boxShadow:`0 8px 36px ${m.color}20`,
      }}>
        <Car color={carColor.hex} dark={carColor.dark}
          engineOn={engineOn} lightOn={lightOn}
          bounce={bounce} shake={shake}/>

        {/* Color picker inside car panel */}
        <div style={{display:"flex",gap:10,justifyContent:"center",marginTop:12}}>
          {CAR_COLORS.map((c,i)=>(
            <button key={i} onClick={()=>handleColorTap(i)} style={{
              width:34,height:34,borderRadius:"50%",
              background:c.hex, border:`3px solid ${i===colorIdx?"#fff":"transparent"}`,
              cursor:"pointer",
              boxShadow:i===colorIdx?`0 0 0 3px ${c.hex}60,0 0 14px ${c.hex}`:`0 2px 8px ${c.hex}50`,
              transform:i===colorIdx?"scale(1.25)":"scale(1)",
              transition:"all 0.2s",
            }}/>
          ))}
        </div>
      </div>

      {/* ── LEARN PHASE ── */}
      {phase==="learn" && (
        <div style={{width:"100%",maxWidth:440,position:"relative",zIndex:1}}>
          {/* Guide bubble */}
          <div style={{
            background:"rgba(255,255,255,0.04)",
            border:`1px solid ${m.color}35`,
            borderRadius:22, padding:"16px 18px", marginBottom:16,
            display:"flex",gap:12,alignItems:"flex-start",
          }}>
            <div style={{fontSize:40,flexShrink:0,animation:"sc-float 2s ease-in-out infinite"}}>👨‍🔧</div>
            <div>
              <div style={{fontSize:12,color:m.color,fontWeight:900,marginBottom:4,letterSpacing:1}}>MECHANIC GUIDE</div>
              <div style={{fontSize:16,fontWeight:800,lineHeight:1.5,marginBottom:4}}>{guide}</div>
              <div style={{fontSize:13,color:"#556",fontWeight:700}}>{guideKR}</div>
            </div>
          </div>

          {/* BIG word button */}
          <button onClick={handleWordTap} style={{
            width:"100%", padding:"28px 16px",
            background:`linear-gradient(135deg,${m.color}22,${m.color}0a)`,
            border:`3px solid ${m.color}60`,
            borderRadius:24, marginBottom:14,
            cursor:"pointer", textAlign:"center",
            boxShadow:`0 4px 24px ${m.color}30`,
            transition:"all 0.15s",
          }}>
            <div style={{
              fontFamily:"'Fredoka One',cursive",
              fontSize:"clamp(36px,10vw,52px)",
              color:m.color, letterSpacing:4,
              textShadow:`0 0 20px ${m.color}60`,
            }}>{m.word}</div>
            <div style={{color:"#556",fontSize:16,fontWeight:800,marginTop:4}}>{m.wordKR}</div>
            <div style={{color:"#445",fontSize:13,fontWeight:700,marginTop:6}}>🔊 눌러서 들어봐!</div>
          </button>

          {/* Sentence */}
          <button onClick={handleSentenceTap} style={{
            width:"100%", padding:"18px 16px",
            background:"rgba(255,255,255,0.04)",
            border:"1px solid rgba(255,255,255,0.1)",
            borderRadius:18, marginBottom:18,
            cursor:"pointer", textAlign:"center",
          }}>
            <div style={{fontSize:13,color:"#FFD600",fontWeight:900,marginBottom:6}}>📢 MISSION SENTENCE</div>
            <div style={{fontFamily:"'Fredoka One',cursive",fontSize:"clamp(17px,4.5vw,22px)",color:"#fff",lineHeight:1.4}}>
              "{m.sentence}"
            </div>
            <div style={{color:"#556",fontSize:13,fontWeight:700,marginTop:6}}>{m.sentenceKR}</div>
          </button>

          {/* Next button - HUGE */}
          <button onClick={goToQuiz} style={{
            width:"100%", padding:"22px",
            background:`linear-gradient(135deg,${m.color},${m.dark})`,
            border:"none", borderRadius:22,
            fontFamily:"'Fredoka One',cursive",
            fontSize:"clamp(22px,6vw,28px)",
            color:"#fff", cursor:"pointer",
            boxShadow:`0 8px 28px ${m.color}55`,
            letterSpacing:1,
          }}>
            ⚡ 퀴즈 풀기! Quiz Time!
          </button>
        </div>
      )}

      {/* ── QUIZ PHASE ── */}
      {phase==="quiz" && (
        <div style={{width:"100%",maxWidth:440,position:"relative",zIndex:1}}>
          {/* Question */}
          <div style={{
            background:`${m.color}13`, border:`2px solid ${m.color}40`,
            borderRadius:22, padding:"22px 18px", marginBottom:18,
            textAlign:"center",
          }}>
            <div style={{fontSize:36,marginBottom:10}}>🤔</div>
            <div style={{fontSize:12,color:m.color,fontWeight:900,marginBottom:8,letterSpacing:1}}>QUIZ</div>
            <div style={{
              fontFamily:"'Fredoka One',cursive",
              fontSize:"clamp(20px,5.5vw,26px)",
              lineHeight:1.3,
            }}>{m.quiz.q}</div>
          </div>

          {/* Answer buttons - BIG */}
          <div style={{display:"flex",flexDirection:"column",gap:14}}>
            {m.quiz.choices.map((ch,i)=>(
              <button key={i} onClick={()=>handleQuiz(ch)} style={{
                padding:"22px 20px",
                borderRadius:20,
                border:`3px solid ${
                  quizResult==="correct"&&ch===m.quiz.a?"#1DB954"
                  :quizResult==="wrong"&&ch===m.quiz.a?"#FF3B3B"
                  :"rgba(255,255,255,0.12)"
                }`,
                background: quizResult==="correct"&&ch===m.quiz.a?"rgba(29,185,84,0.22)"
                  :quizResult==="wrong"&&ch===m.quiz.a?"rgba(255,59,59,0.18)"
                  :"rgba(255,255,255,0.05)",
                color:"#fff",
                fontFamily:"'Fredoka One',cursive",
                fontSize:"clamp(22px,6vw,28px)",
                cursor:"pointer", textAlign:"left",
                transition:"all 0.2s",
                display:"flex",alignItems:"center",gap:16,
                boxShadow: quizResult==="correct"&&ch===m.quiz.a?"0 0 20px rgba(29,185,84,0.4)":"none",
              }}>
                <span style={{
                  width:44,height:44,borderRadius:"50%",
                  background:"rgba(255,255,255,0.08)",
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:20,flexShrink:0,
                }}>
                  {quizResult==="correct"&&ch===m.quiz.a?"✅"
                  :quizResult==="wrong"&&ch===m.quiz.a?"❌"
                  :["🅐","🅑","🅒"][i]}
                </span>
                {ch}
              </button>
            ))}
          </div>

          <button onClick={()=>setPhase("learn")} style={{
            width:"100%", marginTop:18, padding:"14px",
            background:"rgba(255,255,255,0.05)",
            border:"1px solid rgba(255,255,255,0.1)",
            borderRadius:16, color:"#556",
            fontWeight:800, fontSize:15, cursor:"pointer",
          }}>← 다시 배우기</button>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// STORY SCREEN
// ═══════════════════════════════════════════════════════
function Story({ name, onBack }) {
  const [page, setPage] = useState(0);
  const sp = STORY[page];
  const text = sp.text(name);

  useEffect(()=>{
    setTimeout(()=>speak(text, 0.78, 1.05), 300);
  },[page]);

  return (
    <div style={{
      minHeight:"100vh", display:"flex", flexDirection:"column",
      background:`radial-gradient(ellipse at 50% 30%,${sp.accent}18,${sp.bg} 60%)`,
      color:"#fff", padding:"20px 16px", alignItems:"center",
      fontFamily:"'Nunito',sans-serif", transition:"background 0.8s ease",
      position:"relative",
    }}>
      <Stars/>
      {/* Header */}
      <div style={{
        display:"flex",justifyContent:"space-between",alignItems:"center",
        width:"100%",maxWidth:440,marginBottom:24,position:"relative",zIndex:1,
      }}>
        <button onClick={onBack} style={{
          background:"rgba(0,0,0,0.35)",border:"1px solid rgba(255,255,255,0.15)",
          borderRadius:14,padding:"10px 18px",color:"#aab",fontWeight:900,fontSize:15,cursor:"pointer",
        }}>← 뒤로</button>
        <div style={{fontFamily:"'Fredoka One',cursive",fontSize:18,color:sp.accent}}>
          📖 {name}의 이야기
        </div>
        <div style={{
          background:"rgba(0,0,0,0.35)",borderRadius:14,padding:"10px 14px",
          fontSize:15,fontWeight:800,color:"#aab",
        }}>{page+1}/{STORY.length}</div>
      </div>

      {/* Story card */}
      <div style={{
        flex:1,display:"flex",flexDirection:"column",
        justifyContent:"center",alignItems:"center",
        width:"100%",maxWidth:440,position:"relative",zIndex:1,
      }}>
        <div style={{fontSize:100,animation:"sc-float 3s ease-in-out infinite",marginBottom:24}}>
          {sp.emoji}
        </div>

        {/* Page badge */}
        <div style={{
          background:`${sp.accent}25`,border:`2px solid ${sp.accent}50`,
          borderRadius:50,padding:"6px 22px",
          fontFamily:"'Fredoka One',cursive",fontSize:15,color:sp.accent,marginBottom:18,
        }}>Page {page+1}</div>

        <div style={{
          background:"rgba(0,0,0,0.4)",backdropFilter:"blur(12px)",
          borderRadius:26,padding:"26px 22px",
          border:"1px solid rgba(255,255,255,0.1)",
          fontSize:"clamp(18px,5vw,23px)",fontWeight:800,
          lineHeight:1.65,textAlign:"center",
          boxShadow:`0 8px 40px rgba(0,0,0,0.5),0 0 0 1px ${sp.accent}20`,
        }}>{text}</div>

        <button onClick={()=>speak(text,0.78,1.05)} style={{
          marginTop:16,
          background:`${sp.accent}20`,border:`1px solid ${sp.accent}40`,
          borderRadius:50,padding:"10px 26px",
          color:sp.accent,fontFamily:"'Fredoka One',cursive",
          fontSize:17,cursor:"pointer",
        }}>🔊 다시 듣기</button>
      </div>

      {/* Nav */}
      <div style={{
        display:"flex",gap:12,width:"100%",maxWidth:440,
        marginTop:24,position:"relative",zIndex:1,
      }}>
        <button onClick={()=>setPage(p=>Math.max(0,p-1))} disabled={page===0} style={{
          flex:1,padding:"18px",borderRadius:18,
          background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.12)",
          color:page===0?"#333":"#fff",fontFamily:"'Fredoka One',cursive",
          fontSize:20,cursor:page===0?"not-allowed":"pointer",
        }}>← 이전</button>
        {page<STORY.length-1?(
          <button onClick={()=>setPage(p=>p+1)} style={{
            flex:2,padding:"18px",borderRadius:18,
            background:`linear-gradient(135deg,${sp.accent},${sp.accent}bb)`,
            border:"none",color:"#000",fontFamily:"'Fredoka One',cursive",
            fontSize:20,cursor:"pointer",
            boxShadow:`0 6px 20px ${sp.accent}50`,
          }}>다음 →</button>
        ):(
          <button onClick={onBack} style={{
            flex:2,padding:"18px",borderRadius:18,
            background:"linear-gradient(135deg,#FFD600,#FF6B00)",
            border:"none",color:"#000",fontFamily:"'Fredoka One',cursive",
            fontSize:20,cursor:"pointer",
          }}>🏆 끝!</button>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// TROPHY ROOM
// ═══════════════════════════════════════════════════════
function Trophy({ name, completed, score, onBack }) {
  const stars = Math.ceil((completed.size/10)*5);
  const allDone = completed.size===10;
  return (
    <div style={{
      minHeight:"100vh",
      background:"radial-gradient(ellipse at 50% 10%,#1a1200,#050400)",
      color:"#fff",fontFamily:"'Nunito',sans-serif",
      padding:"20px 16px 100px",display:"flex",flexDirection:"column",alignItems:"center",
      position:"relative",
    }}>
      <Stars/>
      <div style={{position:"relative",zIndex:1,width:"100%",maxWidth:440}}>
        <div style={{
          display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22,
        }}>
          <button onClick={onBack} style={{
            background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.1)",
            borderRadius:14,padding:"10px 18px",color:"#7788aa",fontWeight:900,fontSize:15,cursor:"pointer",
          }}>← 지도</button>
          <div style={{fontFamily:"'Fredoka One',cursive",fontSize:20,color:"#FFD600"}}>
            🏆 트로피 룸
          </div>
          <div style={{width:70}}/>
        </div>

        {/* Score hero */}
        <div style={{
          textAlign:"center",marginBottom:22,
          background:"linear-gradient(135deg,rgba(255,214,0,0.1),rgba(255,107,0,0.07))",
          borderRadius:26,padding:"28px 20px",
          border:"1px solid rgba(255,214,0,0.2)",
        }}>
          <div style={{fontSize:80,animation:allDone?"sc-float 2s ease-in-out infinite":"none"}}>
            {allDone?"🏆":"⭐"}
          </div>
          <div style={{fontFamily:"'Fredoka One',cursive",fontSize:26,color:"#FFD600",marginTop:10}}>
            {name}의 점수
          </div>
          <div style={{fontFamily:"'Fredoka One',cursive",fontSize:52,color:"#fff",lineHeight:1}}>
            {score}
          </div>
          <div style={{color:"#556",fontSize:15,fontWeight:800,marginTop:6}}>
            {completed.size} / 10 미션 완료
          </div>
          {allDone && (
            <div style={{
              marginTop:14,background:"rgba(255,214,0,0.12)",
              border:"1px solid #FFD60050",borderRadius:14,
              padding:"12px 20px",color:"#FFD600",
              fontFamily:"'Fredoka One',cursive",fontSize:17,
            }}>🎉 GALAXY GRAND PRIX CHAMPION! 🎉</div>
          )}
        </div>

        {/* Stars */}
        <div style={{textAlign:"center",marginBottom:22}}>
          <div style={{color:"#445",fontSize:14,fontWeight:800,marginBottom:8}}>별점</div>
          <div style={{fontSize:40}}>
            {Array.from({length:5},(_,i)=>(
              <span key={i} style={{opacity:i<stars?1:0.15,transition:"opacity 0.3s"}}>⭐</span>
            ))}
          </div>
        </div>

        {/* Parts grid */}
        <div style={{
          fontFamily:"'Fredoka One',cursive",fontSize:18,
          color:"#FFD600",marginBottom:14,textAlign:"center",
        }}>🔧 수집한 부품</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
          {MISSIONS.map(m=>(
            <div key={m.id} style={{
              aspectRatio:"1",borderRadius:16,
              background:completed.has(m.id)?`${m.color}20`:"rgba(255,255,255,0.03)",
              border:`1.5px solid ${completed.has(m.id)?m.color:"rgba(255,255,255,0.06)"}`,
              display:"flex",flexDirection:"column",
              alignItems:"center",justifyContent:"center",
              padding:8,textAlign:"center",
              boxShadow:completed.has(m.id)?`0 0 12px ${m.color}30`:"none",
              transition:"all 0.3s",
            }}>
              <div style={{
                fontSize:24,
                filter:completed.has(m.id)?"none":"grayscale(1) opacity(0.2)",
              }}>{m.reward}</div>
              <div style={{
                fontSize:9,fontWeight:800,marginTop:4,
                color:completed.has(m.id)?m.color:"#333",
              }}>{m.name.split(" ")[0]}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ROOT
// ═══════════════════════════════════════════════════════
export default function App() {
  const [screen, setScreen] = useState("splash");
  const [name, setName]     = useState("");
  const [missionIdx, setMissionIdx] = useState(0);
  const [completed, setCompleted]   = useState(new Set());
  const [score, setScore]           = useState(0);

  // Load save
  useEffect(()=>{
    const s = loadSave();
    if (s) {
      setName(s.name||""); setMissionIdx(s.missionIdx||0);
      setCompleted(new Set(s.completed||[])); setScore(s.score||0);
      if (s.name) setScreen("map");
    }
  },[]);

  // Write save on change
  useEffect(()=>{
    if (name) writeSave({ name, missionIdx, completed:[...completed], score });
  },[name,missionIdx,completed,score]);

  const handleStart = (n) => {
    setName(n);
    setScreen("map");
    speak(`Hello ${n}! Welcome to Super Car Adventure! Let's go!`, 0.85, 1.15);
  };

  const handleComplete = (missionId) => {
    const newCompleted = new Set([...completed, missionId]);
    setCompleted(newCompleted);
    setScore(s=>s+20);
    const next = MISSIONS.findIndex(m=>!newCompleted.has(m.id));
    if (next!==-1) setMissionIdx(next);
    setScreen("map");
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
        body{overscroll-behavior:none;background:#050510;}
        button{outline:none;font-family:inherit;}
        input{font-family:inherit;}

        @keyframes sc-twinkle{
          0%,100%{opacity:0.15;transform:scale(1)}
          50%{opacity:0.7;transform:scale(1.4)}
        }
        @keyframes sc-float{
          0%,100%{transform:translateY(0)}
          50%{transform:translateY(-14px)}
        }
        @keyframes sc-fall{
          to{transform:translateY(115vh) rotate(720deg);opacity:0}
        }
        @keyframes sc-pop{
          0%{opacity:0;transform:translateX(-50%) scale(0.3) rotate(-12deg)}
          35%{opacity:1;transform:translateX(-50%) scale(1.18) rotate(4deg)}
          70%{opacity:1;transform:translateX(-50%) scale(0.95)}
          100%{opacity:0;transform:translateX(-50%) scale(0.85) translateY(-50px)}
        }
        @keyframes sc-bounce{
          from{transform:translateY(0)}
          to{transform:translateY(-9px)}
        }
        @keyframes sc-shake{
          0%,100%{transform:translateX(0)}
          20%{transform:translateX(-10px) rotate(-1.5deg)}
          40%{transform:translateX(10px) rotate(1.5deg)}
          60%{transform:translateX(-7px)}
          80%{transform:translateX(7px)}
        }
        @keyframes sc-wheel{
          from{transform:rotate(0deg)}
          to{transform:rotate(360deg)}
        }
        @keyframes sc-pulse{
          from{opacity:0.5;transform:scale(0.88)}
          to{opacity:1;transform:scale(1.12)}
        }
      `}</style>

      {/* Bottom nav */}
      {["map","story","trophy"].includes(screen) && (
        <div style={{
          position:"fixed",bottom:0,left:0,right:0,zIndex:200,
          background:"rgba(5,5,16,0.97)",backdropFilter:"blur(16px)",
          borderTop:"1px solid rgba(255,255,255,0.07)",
          display:"flex",padding:"8px 0 16px",
        }}>
          {[
            {id:"map",   icon:"🗺️", label:"미션"},
            {id:"story", icon:"📖", label:"동화"},
            {id:"trophy",icon:"🏆", label:"트로피"},
          ].map(t=>(
            <button key={t.id} onClick={()=>setScreen(t.id)} style={{
              flex:1,display:"flex",flexDirection:"column",
              alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",
              color:screen===t.id?"#FFD600":"#334",
              transition:"color 0.2s",
            }}>
              <div style={{fontSize:26}}>{t.icon}</div>
              <div style={{
                fontSize:12,fontWeight:800,
                fontFamily:"'Fredoka One',cursive",
              }}>{t.label}</div>
            </button>
          ))}
        </div>
      )}

      {screen==="splash" && <Splash onStart={handleStart}/>}
      {screen==="map"    && <Map name={name} completed={completed} score={score} onSelect={i=>{setMissionIdx(i);setScreen("mission");}}/>}
      {screen==="mission"&& <Mission mission={MISSIONS[missionIdx]} name={name} onComplete={handleComplete} onBack={()=>setScreen("map")}/>}
      {screen==="story"  && <Story name={name} onBack={()=>setScreen("map")}/>}
      {screen==="trophy" && <Trophy name={name} completed={completed} score={score} onBack={()=>setScreen("map")}/>}
    </>
  );
}
