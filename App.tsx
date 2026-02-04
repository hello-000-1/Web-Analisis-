
import React, { useState } from 'react';
import { AppStatus, SiteAnalysis } from './types';
import { analyzeWebsite } from './services/gemini';
import ScoreChart from './components/ScoreChart';
import { 
  Search, 
  Globe, 
  ShieldCheck, 
  Zap, 
  Layout, 
  Code, 
  BarChart3, 
  ArrowRight,
  RefreshCcw,
  ExternalLink
} from 'lucide-react';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [analysis, setAnalysis] = useState<SiteAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    
    let finalUrl = url.trim();
    if (!/^https?:\/\//i.test(finalUrl)) {
      finalUrl = 'https://' + finalUrl;
    }

    setStatus(AppStatus.ANALYZING);
    setError(null);
    try {
      const data = await analyzeWebsite(finalUrl);
      setAnalysis(data);
      setStatus(AppStatus.RESULT);
    } catch (err) {
      setError('Ocurrió un error al analizar el sitio. Verifica la URL e intenta de nuevo.');
      setStatus(AppStatus.ERROR);
    }
  };

  const reset = () => {
    setStatus(AppStatus.IDLE);
    setAnalysis(null);
    setUrl('');
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-zinc-950 text-zinc-100 pb-20">
      {/* Decorative Orbs */}
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>

      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-800/50 glass-panel backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer group" onClick={reset}>
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5 text-white fill-current" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-500">NetViz AI</span>
          </div>
          <div className="flex gap-4">
            <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Documentación</button>
            <button className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Precios</button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 relative">
        {status !== AppStatus.RESULT ? (
          <div className="max-w-2xl mx-auto text-center space-y-10 py-12">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                Impulsado por Gemini 3 Pro
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
                Análisis Inteligente de <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">Sitios Web</span>
              </h1>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-lg mx-auto">
                Obtén una visión profunda de cualquier URL en tiempo real. SEO, UX y tecnología al descubierto.
              </p>
            </div>

            <form onSubmit={handleAnalyze} className="relative group max-w-xl mx-auto">
              <div className="absolute inset-0 bg-indigo-500/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
              <div className="relative flex items-center">
                <div className="absolute left-4 text-zinc-500">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  placeholder="Introduce la URL (ej: google.com)"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl py-5 pl-12 pr-40 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/40 transition-all placeholder:text-zinc-600"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={status === AppStatus.ANALYZING}
                />
                <button
                  type="submit"
                  disabled={status === AppStatus.ANALYZING}
                  className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 text-white rounded-xl px-6 font-bold flex items-center gap-2 transition-all active:scale-95 shadow-lg shadow-indigo-600/20"
                >
                  {status === AppStatus.ANALYZING ? (
                    <RefreshCcw className="w-5 h-5 animate-spin" />
                  ) : (
                    <>Analizar <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </div>
            </form>

            {error && (
              <p className="text-red-400 text-sm bg-red-400/5 py-3 rounded-lg border border-red-400/10">
                {error}
              </p>
            )}

            <div className="pt-8 flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
              <span className="text-xs font-bold tracking-widest uppercase">Tecnología</span>
              <span className="text-xs font-bold tracking-widest uppercase">SEO Score</span>
              <span className="text-xs font-bold tracking-widest uppercase">UX Audit</span>
              <span className="text-xs font-bold tracking-widest uppercase">Security</span>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            {/* Top Bar Analysis */}
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between glass-panel p-6 rounded-3xl glow-indigo backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-zinc-800 rounded-2xl flex items-center justify-center border border-zinc-700">
                  <Globe className="w-8 h-8 text-indigo-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{analysis?.title}</h2>
                  <p className="text-zinc-500 text-sm flex items-center gap-1.5">
                    {url} <ExternalLink className="w-3 h-3" />
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={reset} className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-sm font-semibold transition-colors">Nueva Búsqueda</button>
                <button className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold transition-all shadow-lg shadow-indigo-600/10">Exportar PDF</button>
              </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              
              {/* Score Widgets */}
              <div className="lg:col-span-1 space-y-6">
                <div className="glass-panel p-6 rounded-3xl space-y-6">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <BarChart3 className="w-4 h-4" /> Métricas
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(analysis?.scores || {}).map(([key, val]) => {
                      // Fix: Cast val to number to resolve 'unknown' comparison error
                      const score = val as number;
                      return (
                        <div key={key} className="space-y-2">
                          <div className="flex justify-between text-xs font-bold">
                            <span className="capitalize">{key === 'ux' ? 'UX Design' : key}</span>
                            <span className={score > 80 ? 'text-green-400' : score > 50 ? 'text-amber-400' : 'text-red-400'}>{score}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ${score > 80 ? 'bg-green-500' : score > 50 ? 'bg-amber-500' : 'bg-red-500'}`}
                              style={{ width: `${score}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="glass-panel p-6 rounded-3xl space-y-4">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" /> Seguridad
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="text-4xl font-black text-green-400">{analysis?.scores.security}</div>
                    <p className="text-xs text-zinc-500">Protocolos SSL detectados y reputación de dominio positiva.</p>
                  </div>
                </div>

                {/* Grounding Sources - MANDATORY when using googleSearch tool */}
                {analysis?.groundingSources && analysis.groundingSources.length > 0 && (
                  <div className="glass-panel p-6 rounded-3xl space-y-4">
                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                      <Search className="w-4 h-4" /> Fuentes Web
                    </h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
                      {analysis.groundingSources.map((source, idx) => (
                        <a 
                          key={idx}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block p-2 rounded-lg bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 transition-all text-left"
                        >
                          <div className="text-[10px] text-indigo-400 font-bold truncate">{source.title}</div>
                          <div className="text-[8px] text-zinc-500 truncate">{source.uri}</div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Central Report */}
              <div className="lg:col-span-2 space-y-6">
                <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Layout className="w-5 h-5 text-indigo-400" /> Resumen del Sitio
                  </h3>
                  <p className="text-zinc-300 leading-relaxed text-lg italic">
                    "{analysis?.summary}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="glass-panel p-6 rounded-3xl space-y-4">
                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                      <Code className="w-4 h-4" /> Tecnologías
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis?.techStack.map(tech => (
                        <span key={tech} className="px-3 py-1 bg-zinc-800 border border-zinc-700 rounded-lg text-xs font-medium hover:border-zinc-500 transition-colors cursor-default">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-panel p-6 rounded-3xl space-y-4">
                    <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                      <Zap className="w-4 h-4" /> Optimizaciones
                    </h3>
                    <ul className="space-y-3">
                      {analysis?.suggestions.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="text-xs text-zinc-400 flex items-start gap-2">
                          <div className="w-1 h-1 bg-amber-500 rounded-full mt-1.5 shrink-0"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Right Column Visuals */}
              <div className="lg:col-span-1 space-y-6">
                <div className="glass-panel p-6 rounded-3xl flex flex-col items-center">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-4">Análisis Visual</h3>
                  <ScoreChart scores={analysis?.scores || { performance: 0, seo: 0, accessibility: 0, ux: 0 }} />
                </div>

                <div className="glass-panel p-6 rounded-3xl space-y-4">
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest">Colores</h3>
                  <div className="flex justify-between items-center">
                    <div className="flex -space-x-3">
                      {analysis?.colors.map(color => (
                        <div 
                          key={color} 
                          className="w-10 h-10 rounded-full border-2 border-zinc-900 shadow-xl"
                          style={{ backgroundColor: color.startsWith('#') ? color : '#333' }}
                          title={color}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500">{analysis?.colors[0]}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Floating Status Bar */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 glass-panel px-6 py-3 rounded-2xl flex items-center gap-8 border-indigo-500/10 shadow-2xl z-50 backdrop-blur-md">
        <div className="flex items-center gap-2 text-xs font-bold text-zinc-500">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          GEMINI 3 PRO LIVE
        </div>
        <div className="h-4 w-px bg-zinc-800"></div>
        <div className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
          NetViz v2.0
        </div>
      </footer>
    </div>
  );
};

export default App;
