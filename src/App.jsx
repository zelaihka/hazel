import { useState } from 'react';
import {
  User,
  ArrowRight,
  CheckCircle,
  BrainCircuit,
  Info,
  TrendingUp,
  Briefcase,
  Play,
  Laptop,
  Presentation,
  Video,
  XCircle,
  Sparkles
} from 'lucide-react';

import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import heroImg from './assets/hero.png';
import './App.css';

const SCENES = [
  {
    id: 1,
    title: "Step 1: The Examination (60 min)",
    icon: <Video className="w-6 h-6" />,
    description:
      "You're watching a consultant on a structured video call with Sam, the manager of 'The Daily Grind'. This is the discovery phase. The consultant isn't pitching yet—they are listening. They ask: 'What tasks do you hate the most? Where does your team lose the most time every day?'",
    consultantLogic:
      "The Examination is about diagnosing before prescribing. By asking what they 'hate' or 'where they lose time,' the consultant identifies high-friction areas. Sam admits that manual inventory and staff scheduling are 'soul-crushing' tasks taking 15 hours every week.",
    prompt:
      "If Sam says he hates 'spending 15 hours every week on inventory and employee schedules,' what follow-up question would you ask to find out the business impact of that task?",
    expertInsights:
      "An expert might ask: 'When you're stuck doing that, what high-value work (like marketing or training) are you forced to ignore?' or 'How often do mistakes in those 15 hours lead to running out of stock or staff no-shows?'",
    consultantAction:
      "The consultant listens for emotional cues and specific bottlenecks that indicate a need for automation."
  },
  {
    id: 2,
    title: "Step 2: The Research (48 hours)",
    icon: <Laptop className="w-6 h-6" />,
    description:
      "After the call, the consultant spends time identifying 2–3 AI tools that solve Sam's specific problems. They don't spend days Googling; they use curated resources to quickly find a scheduling tool and an inventory tracker that talk to each other to reclaim those 15 hours.",
    consultantLogic:
      "This is where the gap between a problem and a solution is bridged. The consultant filters the noise of the AI world for the client. The value here is finding a simple fix that the busy owner wouldn't have found on their own.",
    prompt:
      "Why is offering 2-3 specific tool options better than just giving Sam a list of 10 different apps to look at?",
    expertInsights:
      "Clients pay you to remove 'Decision Fatigue.' Giving too many options makes them more overwhelmed. 2-3 curated tools show you've done the heavy lifting of vetting them for their specific 15-hour bottleneck.",
    consultantAction:
      "The consultant identifies two highly-rated tools that integrate perfectly with the shop's existing Point of Sale system."
  },
  {
    id: 3,
    title: "Step 3: The Prescription (The Report)",
    icon: <Presentation className="w-6 h-6" />,
    description:
      "The consultant delivers the final 'Prescription'—a clear, visual slide deck. They show Sam exactly which tools to use, how they work together, and the expected ROI. They provide a breakdown of how Sam can get his 15 hours back every single week.",
    consultantLogic:
      "The Prescription is the deliverable the client pays for. It must be visual and actionable. You aren't just giving information; you're giving them a roadmap. When the ROI is clear, the monthly cost of the tool becomes an easy investment.",
    prompt:
      "Sam's boss is worried about the $50/month cost of the new tools. How would you explain the 'Prescription' to show them that this is actually saving the business money?",
    expertInsights:
      "Focus on the 'Cost of Inaction.' You might say: 'We are trading $50 a month to gain 60 hours of management time back every month. If we value Sam's time at just $25/hr, the business is currently losing $1,500/month in wasted labor.'",
    consultantAction:
      "The consultant presents the final report, focusing on the total 15 hours saved and the error-reduction benefits."
  }
];

const GlobalStyles = () => (
  <style
    dangerouslySetInnerHTML={{
      __html: `
      @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');
      body { font-family: 'DM Sans', sans-serif; color: #202020; }
    `
    }}
  />
);

const AuditApp = () => {
  const [gameState, setGameState] = useState('intro');
  const [currentStep, setCurrentStep] = useState(0);
  const [studentInputs, setStudentInputs] = useState({ 1: "", 2: "", 3: "" });
  const [showLogic, setShowLogic] = useState(false);
  const [showInsightPopup, setShowInsightPopup] = useState(false);
  const [finalReflection, setFinalReflection] = useState("");

  const activeScene = SCENES[currentStep];

  const handleNextStep = () => {
    if (currentStep < SCENES.length - 1) {
      setCurrentStep((prev) => prev + 1);
      setShowLogic(false);
      setShowInsightPopup(false);
    } else {
      setGameState('complete');
    }
  };

  const handleInputChange = (val) => {
    setStudentInputs({ ...studentInputs, [SCENES[currentStep].id]: val });
  };

  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-white p-6 flex items-center justify-center text-[#202020]">
        <GlobalStyles />
        <div className="max-w-3xl w-full bg-white rounded-[2.5rem] shadow-2xl p-10 md:p-16 text-center border border-[#f190cb]/30">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#f190cb]/20 text-[#a8155a] rounded-3xl mb-8 transform -rotate-6">
            <BrainCircuit className="w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black mb-6 leading-tight">The AI Tools Audit</h1>
          <div className="space-y-6 text-left mb-10">
            <div className="p-8 bg-[#f190cb]/10 rounded-2xl border border-[#f190cb]/50">
              <h2 className="text-xl font-bold text-[#6b0535] mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5" /> The Consultant's Mindset
              </h2>
              <p className="leading-relaxed mb-4">
                Let's walk through this whole process in action. Imagine there's a local coffee shop in the area called <strong>The Daily Grind</strong>.
              </p>
              <p className="leading-relaxed">
                The manager, Sam, is drowning in admin work. You're going to watch a consultant use the three steps of the <strong>AI Tools Audit</strong> to save Sam's business 15 hours every week.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center text-[10px] font-black uppercase text-[#a8155a]/70">
              <div className="p-3 border border-[#f190cb] rounded-xl bg-white shadow-sm flex flex-col gap-1">
                <span className="text-lg text-[#6b0535]">1</span> The Examination
              </div>
              <div className="p-3 border border-[#f190cb] rounded-xl bg-white shadow-sm flex flex-col gap-1">
                <span className="text-lg text-[#6b0535]">2</span> The Research
              </div>
              <div className="p-3 border border-[#f190cb] rounded-xl bg-white shadow-sm flex flex-col gap-1">
                <span className="text-lg text-[#6b0535]">3</span> The Prescription
              </div>
            </div>
          </div>
          <button
            onClick={() => setGameState('simulation')}
            className="w-full md:w-auto bg-[#6b0535] text-white px-12 py-5 rounded-full font-black shadow-xl hover:bg-[#a8155a] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg"
          >
            Start the Story <Play className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>
    );
  }

  if (gameState === 'complete') {
    return (
      <div className="min-h-screen bg-white p-6 flex items-center justify-center text-[#202020]">
        <GlobalStyles />
        <div className="max-w-3xl w-full bg-white rounded-[2.5rem] shadow-2xl p-10 md:p-14 text-center border border-[#f190cb]/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-[#6b0535]" />
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#f190cb]/20 text-[#df237b] rounded-full mb-6">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-black mb-4 uppercase tracking-tight">Audit Successfully Delivered</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mb-8">
            <div className="p-6 bg-[#f190cb]/10 rounded-2xl border border-[#f190cb]/50">
              <h4 className="text-[10px] font-black text-[#a8155a] uppercase mb-4 tracking-widest leading-relaxed">
                3-Step Process Complete:
              </h4>
              <ul className="text-xs space-y-4 font-medium">
                <li className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#ff4ca7] text-white text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    1
                  </div>
                  <span>
                    <strong>The Examination:</strong> 60-min discovery phase to diagnose the 15-hour week bottleneck.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#ff4ca7] text-white text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    2
                  </div>
                  <span>
                    <strong>The Research:</strong> Identifying specific AI tools that save 15 hours.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-5 h-5 rounded-full bg-[#ff4ca7] text-white text-[10px] flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    3
                  </div>
                  <span>
                    <strong>The Prescription:</strong> Delivering a visual report showing ROI on reclaimed time.
                  </span>
                </li>
              </ul>
            </div>
            <div className="p-6 bg-[#f190cb]/5 rounded-2xl border border-[#f190cb]/30 flex flex-col justify-center">
              <p className="text-sm leading-relaxed">
                By delivering this Audit, you've seen how a consultant saves Sam 15 hours of manual work every week.
                This is high-value work: you remove stress and return <strong>Time</strong> to the owner.
              </p>
            </div>
          </div>

          <div className="space-y-4 text-left mb-8">
            <label className="block font-black text-sm uppercase tracking-wider leading-snug">
              Reflection: Why does this offer work so well, and why is it the perfect starting point for an AI Consulting business?
            </label>
            <textarea
              className="w-full p-6 rounded-3xl border-2 border-[#f190cb]/50 focus:border-[#a8155a] focus:ring-0 outline-none transition-all bg-white text-[#202020] text-sm font-medium h-32 resize-none shadow-inner"
              placeholder="Type your answer here..."
              value={finalReflection}
              onChange={(e) => setFinalReflection(e.target.value)}
            />
          </div>

          <button
            disabled={!finalReflection}
            onClick={() => window.location.reload()}
            className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-xl ${
              finalReflection
                ? 'bg-[#6b0535] text-white hover:bg-[#a8155a]'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
            }`}
          >
            Complete Exercise
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white p-4 md:p-8 relative overflow-x-hidden text-[#202020]">
      <GlobalStyles />

      {showInsightPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#6b0535]/40 backdrop-blur-sm">
          <div className="bg-white rounded-[2.5rem] shadow-2xl max-w-lg w-full p-8 border-t-8 border-[#df237b] relative">
            <button
              onClick={() => setShowInsightPopup(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <XCircle className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-3 text-[#a8155a] mb-6">
              <Sparkles className="w-6 h-6" />
              <h4 className="text-xl font-black uppercase tracking-tight">Expert Suggestions</h4>
            </div>
            <div className="bg-[#f190cb]/10 p-6 rounded-2xl border border-[#f190cb]/30 mb-8">
              <p className="leading-relaxed italic font-medium">{activeScene.expertInsights}</p>
            </div>
            <button
              onClick={handleNextStep}
              className="w-full py-5 bg-[#6b0535] text-white rounded-2xl font-black text-lg hover:bg-[#a8155a] transition-all flex items-center justify-center gap-3 shadow-xl"
            >
              Continue to Next Scene <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black flex items-center gap-3">
              <div className="bg-[#6b0535] p-2 rounded-xl text-white shadow-lg">
                <Briefcase className="w-6 h-6" />
              </div>
              AI TOOLS AUDIT SIMULATION
            </h1>
            <p className="text-[#a8155a] mt-1 font-medium italic">Case Study Target: Reclaiming 15 Hours / Week</p>
          </div>
          <div className="flex gap-2">
            {SCENES.map((_, i) => (
              <div
                key={i}
                className={`h-3 w-12 rounded-full transition-all duration-500 shadow-inner ${
                  i <= currentStep ? 'bg-[#ff4ca7]' : 'bg-[#f190cb]/30'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-[#f190cb]/30 flex flex-col min-h-[500px]">
            <div className="bg-[#6b0535] p-6 text-white flex items-center gap-4">
              <div className="p-3 bg-[#a8155a] rounded-2xl shadow-lg">{activeScene.icon}</div>
              <div>
                <span className="text-xs font-bold text-[#f190cb] uppercase tracking-[0.2em]">Live Story</span>
                <h3 className="text-xl font-bold tracking-tight">{activeScene.title}</h3>
              </div>
            </div>

            <div className="p-10 flex-grow flex flex-col bg-white">
              <div className="bg-[#f190cb]/10 rounded-3xl p-8 border border-[#f190cb]/40 mb-10 shadow-sm flex-grow flex items-center">
                <p className="leading-relaxed text-xl font-medium italic text-center w-full">"{activeScene.description}"</p>
              </div>

              <div className="mt-auto flex items-center gap-4 p-5 bg-[#f190cb]/5 rounded-2xl border border-[#f190cb]/20">
                <div className="w-12 h-12 bg-[#a8155a] rounded-full flex items-center justify-center text-white shrink-0 shadow-md">
                  <User className="w-6 h-6" />
                </div>
                <div className="text-sm leading-tight">
                  <span className="font-bold text-[#6b0535] uppercase text-[10px] block mb-1 tracking-widest">
                    The Consultant's Action:
                  </span>
                  {activeScene.consultantAction}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex flex-col">
            {!showLogic ? (
              <div className="flex-grow flex flex-col justify-center items-center text-center p-12 bg-gradient-to-br from-[#6b0535] to-[#a8155a] rounded-[2.5rem] shadow-2xl text-white relative overflow-hidden group min-h-[500px]">
                <div className="absolute top-0 right-0 -mr-16 -mt-16 w-80 h-80 bg-white/10 rounded-full blur-3xl transition-transform duration-700" />
                <div className="animate-pulse mb-8 bg-white/10 p-8 rounded-full backdrop-blur-md">
                  <BrainCircuit className="w-16 h-16 text-[#ff4ca7]" />
                </div>
                <h4 className="text-3xl font-bold mb-4 tracking-tight">Revealing the Strategy</h4>
                <p className="text-[#f190cb] mb-12 leading-relaxed text-base max-w-xs mx-auto">
                  Let's break down the logic behind this part of the AI Tools Audit process.
                </p>
                <button
                  onClick={() => setShowLogic(true)}
                  className="bg-white text-[#6b0535] px-12 py-5 rounded-full font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 group text-lg"
                >
                  SHOW LOGIC <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 border-t-8 border-[#df237b] animate-in slide-in-from-right duration-500 flex-grow flex flex-col border border-[#f190cb]/30 min-h-[500px]">
                <div className="flex items-center gap-3 text-[#a8155a] mb-8 bg-[#f190cb]/20 w-fit px-5 py-2.5 rounded-full">
                  <Info className="w-5 h-5 text-[#df237b]" />
                  <span className="font-black uppercase tracking-widest text-[11px] text-nowrap text-[#6b0535]">
                    Audit Methodology
                  </span>
                </div>

                <div className="relative mb-10">
                  <div className="absolute -left-3 top-0 bottom-0 w-1.5 bg-[#f190cb] rounded-full" />
                  <p className="leading-relaxed text-lg pl-6 font-medium">{activeScene.consultantLogic}</p>
                </div>

                <div className="space-y-5 pt-8 border-t border-[#f190cb]/30 flex-grow flex flex-col">
                  <label className="block font-black text-xs uppercase tracking-wider mb-2 leading-snug">
                    <span className="text-[#a8155a]">Your Task (The Student):</span> {activeScene.prompt}
                  </label>
                  <textarea
                    className="flex-grow w-full p-8 rounded-3xl border-2 border-[#f190cb]/50 focus:border-[#a8155a] focus:ring-0 outline-none transition-all bg-[#f190cb]/5 text-[#202020] placeholder:text-slate-400 resize-none font-medium shadow-inner text-base"
                    placeholder="Type your response here..."
                    value={studentInputs[activeScene.id]}
                    onChange={(e) => handleInputChange(e.target.value)}
                  />

                  {studentInputs[activeScene.id].length > 5 ? (
                    <button
                      onClick={() => setShowInsightPopup(true)}
                      className="w-full py-6 bg-[#ff4ca7] text-white rounded-2xl font-black text-xl hover:bg-[#df237b] transition-all flex items-center justify-center gap-3 shadow-xl animate-in zoom-in"
                    >
                      SEE EXPERT INSIGHTS <Sparkles className="w-6 h-6" />
                    </button>
                  ) : (
                    <div className="w-full py-6 bg-[#f190cb]/20 text-[#f190cb] rounded-2xl font-black text-center text-base italic">
                      Type more to unlock insights...
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        <footer className="mt-12 text-center pb-8">
          <div className="inline-flex items-center gap-2 px-8 py-3 bg-white rounded-full border border-[#f190cb]/50 text-[#a8155a] text-[11px] font-black tracking-widest uppercase shadow-sm">
            <TrendingUp className="w-4 h-4 text-[#ff4ca7]" /> High-Value Skill Training
          </div>
        </footer>
      </div>
    </div>
  );
};

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default AuditApp;
