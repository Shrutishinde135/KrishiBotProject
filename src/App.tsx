import { useState, useEffect, useCallback } from 'react';
import { 
  Home, Cpu, Box, Leaf, History, Bell, 
  Activity, Target, Wifi, ChevronUp, ChevronDown, 
  ChevronLeft, ChevronRight, Square, Zap, FlaskConical, Bug, Sprout, 
  CheckCircle2, AlertCircle, Info, Droplets
} from 'lucide-react';

export default function KrishiBotApp() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mode, setMode] = useState('automatic');
  const [language, setLanguage] = useState('EN');
  const [sensorData, setSensorData] = useState({ soilMoisture: 0 });

  // Using the IP address confirmed in your terminal
  const BACKEND_URL = "http:// 192.168.11.144:5000";

  // useCallback prevents re-render warnings (yellow lines)
  const sendRobotAction = useCallback(async (cmd: string) => {
    try {
      await fetch(`${BACKEND_URL}/api/command`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd }),
      });
    } catch (err) {
      console.error("Backend offline");
    }
  }, [BACKEND_URL]);

  // useEffect connects the app to your ESP32 through the Flask backend
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`${BACKEND_URL}/api/sensors`);
        const data = await response.json();
        setSensorData(data);
      } catch (error) {
        // Hardware connection check
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [BACKEND_URL]);

  // Full translations for the KrishiBot project
  const translations: any = {
    EN: { 
      title: "Krishi Bot", dashboard: "Dashboard", modes: "Modes", storage: "Storage", crops: "Crops", history: "History", alerts: "Alerts",
      status: "Robot Status", soil: "Soil Moisture", manual: "Manual", auto: "Automatic",
      healthy: "Healthy", diseased: "Diseased", warning: "Warning", cropHealth: "Crop Health", usage: "Daily Usage"
    },
    MR: { 
      title: "कृषी बॉट", dashboard: "डॅशबोर्ड", modes: "मोड", storage: "साठवण", crops: "पिके", history: "इतिहास", alerts: "सूचना",
      status: "रोबोट स्थिती", soil: "ओलावा", manual: "मॅन्युअल", auto: "स्वयंचलित",
      healthy: "निरोगी", diseased: "रोगग्रस्त", warning: "चेतावणी", cropHealth: "पीक आरोग्य", usage: "दैनिक वापर"
    }
  };
  const t = translations[language];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 font-sans transition-all antialiased">
      {/* HEADER */}
      <div className="flex justify-between items-center p-4 bg-white sticky top-0 border-b border-slate-200 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <Target className="text-emerald-600" />
          <h1 className="text-xl font-bold tracking-tight">{t.title}</h1>
        </div>
        <div className="flex bg-slate-100 rounded-lg p-1">
          <button onClick={() => setLanguage('EN')} className={`px-2 py-1 rounded text-[10px] font-bold ${language === 'EN' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500'}`}>EN</button>
          <button onClick={() => setLanguage('MR')} className={`px-2 py-1 rounded text-[10px] font-bold ${language === 'MR' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-500'}`}>मरा</button>
        </div>
      </div>

      <main className="p-4 max-w-lg mx-auto">
        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4 animate-in fade-in">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm">
              <h2 className="text-lg font-bold mb-4">{t.status}</h2>
              <div className="flex justify-between text-xs mb-1"><span>{t.soil}</span><span className="font-bold text-emerald-600">{sensorData.soilMoisture}%</span></div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div className="h-full bg-emerald-500 transition-all duration-500" style={{width: `${sensorData.soilMoisture}%`}}></div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MODES & ROBOT CONTROLS */}
        {activeTab === 'modes' && (
          <div className="space-y-6 text-center animate-in slide-in-from-bottom-2">
            <h2 className="text-xl font-bold">{t.modes}</h2>
            <div className="flex gap-3 bg-white p-2 rounded-2xl border border-slate-200">
              <button onClick={() => setMode('automatic')} className={`flex-1 p-3 rounded-xl font-bold transition-all ${mode === 'automatic' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400'}`}>{t.auto}</button>
              <button onClick={() => setMode('manual')} className={`flex-1 p-3 rounded-xl font-bold transition-all ${mode === 'manual' ? 'bg-orange-600 text-white shadow-md' : 'text-slate-400'}`}>{t.manual}</button>
            </div>
            {mode === 'manual' && (
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-200 flex flex-col items-center gap-3 shadow-sm">
                   <button onClick={() => sendRobotAction('FORWARD')} className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-emerald-600 border active:bg-emerald-100 shadow-sm transition-all"><ChevronUp size={32}/></button>
                   <div className="flex gap-3">
                     <button onClick={() => sendRobotAction('LEFT')} className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-emerald-600 border active:bg-emerald-100 shadow-sm transition-all"><ChevronLeft size={32}/></button>
                     <button onClick={() => sendRobotAction('STOP')} className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white border-4 border-white shadow-lg active:scale-95 transition-all"><Square size={20} fill="currentColor"/></button>
                     <button onClick={() => sendRobotAction('RIGHT')} className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-emerald-600 border active:bg-emerald-100 shadow-sm transition-all"><ChevronRight size={32}/></button>
                   </div>
                   <button onClick={() => sendRobotAction('BACKWARD')} className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-emerald-600 border active:bg-emerald-100 shadow-sm transition-all"><ChevronDown size={32}/></button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-3xl border border-slate-200 space-y-2">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Left Pump (P1)</div>
                    <div className="flex gap-2">
                      <button onClick={() => sendRobotAction('1PON')} className="flex-1 bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold active:bg-emerald-700 shadow-sm transition-all">ON</button>
                      <button onClick={() => sendRobotAction('1POFF')} className="flex-1 bg-slate-100 text-slate-500 py-2 rounded-xl text-xs font-bold border border-slate-200 transition-all">OFF</button>
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-3xl border border-slate-200 space-y-2">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Right Pump (P2)</div>
                    <div className="flex gap-2">
                      <button onClick={() => sendRobotAction('2PON')} className="flex-1 bg-emerald-600 text-white py-2 rounded-xl text-xs font-bold active:bg-emerald-700 shadow-sm transition-all">ON</button>
                      <button onClick={() => sendRobotAction('2POFF')} className="flex-1 bg-slate-100 text-slate-500 py-2 rounded-xl text-xs font-bold border border-slate-200 transition-all">OFF</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: STORAGE */}
        {activeTab === 'storage' && (
          <div className="space-y-4 animate-in slide-in-from-bottom-2">
            <h2 className="text-xl font-bold px-1">{t.storage} Monitor</h2>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4"><div className="flex items-center gap-3"><FlaskConical className="text-emerald-600" /><span className="font-bold">Fertilizer</span></div><span className="text-xl font-black">72%</span></div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200"><div className="h-full bg-emerald-500 transition-all duration-1000" style={{width: '72%'}}></div></div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4"><div className="flex items-center gap-3"><Bug className="text-red-500" /><span className="font-bold">Pesticide</span></div><span className="text-xl font-black text-red-500">18%</span></div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200"><div className="h-full bg-red-500 transition-all duration-1000" style={{width: '18%'}}></div></div>
            </div>
          </div>
        )}

        {/* TAB 4: CROPS */}
        {activeTab === 'crops' && (
          <div className="space-y-4 animate-in slide-in-from-bottom-2">
            <h2 className="text-xl font-bold px-1">{t.cropHealth}</h2>
            {[
              { name: language === 'EN' ? 'Tomato Plot A' : 'टोमॅटो प्लॉट A', status: t.healthy, color: 'text-emerald-600', bg: 'bg-emerald-50', icon: '🍅' },
              { name: language === 'EN' ? 'Cotton Field B' : 'कापूस शेत B', status: t.diseased, color: 'text-red-600', bg: 'bg-red-50', disease: language === 'EN' ? 'Powdery Mildew' : 'भुरी रोग' }
            ].map((plot, i) => (
              <div key={i} className="p-4 rounded-3xl border border-slate-200 shadow-sm bg-white"><div className="flex justify-between items-center"><div className="flex items-center gap-3"><span className="text-2xl">{plot.icon}</span><span className="font-bold">{plot.name}</span></div><span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-lg ${plot.color} ${plot.bg}`}>{plot.status}</span></div></div>
            ))}
          </div>
        )}

        {/* TAB 5: HISTORY */}
        {activeTab === 'history' && (
          <div className="space-y-4 animate-in slide-in-from-bottom-2">
            <h2 className="text-xl font-bold px-1 text-left">{t.history}</h2>
            <div className="bg-emerald-600 rounded-3xl p-5 text-white shadow-lg shadow-emerald-200">
              <div className="flex justify-between items-center mb-4 font-bold"><span>Cost Savings</span><span className="text-2xl font-black">₹ 5,640</span></div>
              <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold uppercase">
                <div><Droplets size={16} className="mx-auto mb-1 text-emerald-200"/> Fertilizer<br/>₹1250</div>
                <div><Bug size={16} className="mx-auto mb-1 text-emerald-200"/> Pesticide<br/>₹890</div>
                <div><History size={16} className="mx-auto mb-1 text-emerald-200"/> Labor<br/>₹3500</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: ALERTS */}
        {activeTab === 'alerts' && (
          <div className="space-y-3 animate-in fade-in">
             <h2 className="text-xl font-bold px-1">{t.alerts}</h2>
             <div className="p-4 rounded-2xl flex items-center gap-4 bg-red-50 border border-slate-100 shadow-sm">
                <AlertCircle className="text-red-500" />
                <div><div className="font-bold text-sm text-slate-700">Low Pesticide Level</div><div className="text-[10px] text-slate-400 font-bold uppercase">2 min ago</div></div>
             </div>
          </div>
        )}
      </main>


      {/* FOOTER NAV */}
      <nav className="fixed bottom-0 w-full bg-white/80 backdrop-blur-md border-t border-slate-200 p-2 z-50">
        <div className="flex justify-around items-center max-w-lg mx-auto">
          {[
            { id: 'dashboard', icon: <Home size={22}/>, label: t.dashboard },
            { id: 'modes', icon: <Cpu size={22}/>, label: t.modes },
            { id: 'storage', icon: <Box size={22}/>, label: t.storage },
            { id: 'crops', icon: <Leaf size={22}/>, label: t.crops },
            { id: 'history', icon: <History size={22}/>, label: t.history },
            { id: 'alerts', icon: <Bell size={22}/>, label: t.alerts }
          ].map((item) => (
            <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex flex-col items-center p-2 rounded-2xl transition-all ${activeTab === item.id ? 'text-emerald-600 bg-emerald-50 font-bold' : 'text-slate-400'}`}>
              {item.icon}<span className="text-[8px] uppercase mt-1 leading-none font-bold tracking-tighter">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}