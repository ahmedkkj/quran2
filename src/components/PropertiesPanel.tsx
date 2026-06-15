import { UploadCloud, Wand2, Type, Music, LayoutTemplate, Volume2, Search, SlidersHorizontal } from "lucide-react";
import { cn } from "../lib/utils";

interface PropertiesPanelProps {
  activeTab: string;
}

export default function PropertiesPanel({ activeTab }: PropertiesPanelProps) {
  return (
    <div className="flex flex-col z-10 font-sans w-full col-start-3 col-end-4 row-start-2 row-end-3 bg-app-card border-l border-app-border">
      <div className="h-14 border-b border-app-border flex items-center px-5 shrink-0 bg-transparent">
        <h2 className="font-semibold text-app-text tracking-wide capitalize flex items-center gap-2 text-sm">
          {activeTab === 'media' && <><UploadCloud className="w-4 h-4 text-emerald-400" /> Media Library</>}
          {activeTab === 'quran' && <><Type className="w-4 h-4 text-emerald-400" /> Quran Text Auto-Sync</>}
          {activeTab === 'audio' && <><Music className="w-4 h-4 text-emerald-400" /> AI Audio Processing</>}
          {activeTab === 'bg' && <><LayoutTemplate className="w-4 h-4 text-emerald-400" /> Backgrounds</>}
          {activeTab === 'effects' && <><Wand2 className="w-4 h-4 text-emerald-400" /> Visual Effects</>}
          {activeTab === 'settings' && <><SlidersHorizontal className="w-4 h-4 text-emerald-400" /> Global Design</>}
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
        {activeTab === 'audio' && <AudioPanel />}
        {activeTab === 'quran' && <QuranPanel />}
        {activeTab === 'bg' && <BackgroundPanel />}
        {activeTab === 'media' && <MediaPanel />}
        {activeTab === 'settings' && <SettingsPanel />}
      </div>
    </div>
  );
}

function MediaPanel() {
  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed border-app-border hover:border-app-accent hover:bg-app-accent/5 transition-all rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer group">
        <div className="w-12 h-12 rounded-full bg-app-bg flex items-center justify-center mb-3 group-hover:scale-110 transition-transform border border-app-border">
          <UploadCloud className="w-6 h-6 text-app-text-dim group-hover:text-app-accent" />
        </div>
        <p className="text-sm font-medium text-app-text mb-1">Click or drag files to upload</p>
        <p className="text-xs text-app-text-dim">Supports MP3, WAV, MP4, MOV</p>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Project Assets</h3>
        <div className="space-y-2">
          {['Recitation_AlMulk.mp3', 'Ocean_Bg.mp4', 'Logo.png'].map((file, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-app-bg hover:brightness-110 cursor-pointer transition-all border border-app-border">
              <div className="w-8 h-8 rounded bg-app-card flex items-center justify-center shrink-0 border border-app-border/50">
                {file.endsWith('.mp3') ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <ImageIcon className="w-4 h-4 text-app-text" />}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-medium text-app-text truncate">{file}</p>
                <p className="text-[10px] text-app-text-dim">{(Math.random() * 10).toFixed(1)} MB</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AudioPanel() {
  return (
    <div className="space-y-8">
      <div className="bg-app-accent/10 border border-app-accent/20 rounded-xl p-4 flex gap-3">
        <Wand2 className="w-8 h-8 text-app-accent shrink-0" />
        <div>
          <h3 className="text-sm font-medium text-app-accent mb-1">AI Voice Enhancement</h3>
          <p className="text-[11px] text-app-accent/70 leading-relaxed">Automatically remove background noise, hiss, and balance EQ precisely for Quranic recitation.</p>
          <button className="mt-3 bg-app-accent hover:bg-emerald-400 text-white text-xs font-medium px-3 py-1.5 rounded transition-colors w-full border-none">
            Apply AI Enhancement
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Acoustic Effects</h3>
        
        {['Studio Voice', 'Mosque Reverb', 'Deep Echo'].map((effect, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm text-app-text">{effect}</label>
              <div className="relative inline-block w-8 mr-2 align-middle select-none transition duration-200 ease-in">
                  <input type="checkbox" name="toggle" id={`toggle-${i}`} className="toggle-checkbox absolute block w-4 h-4 rounded-full bg-white border-4 appearance-none cursor-pointer border-neutral-600 checked:right-0 checked:border-app-accent transition-all duration-300" defaultChecked={i===1} />
                  <label htmlFor={`toggle-${i}`} className="toggle-label block overflow-hidden h-4 rounded-full bg-app-border cursor-pointer"></label>
              </div>
            </div>
            {i === 1 && (
              <div className="flex items-center gap-2">
                <div className="relative w-full h-1 bg-app-border rounded-lg overflow-hidden">
                  <div className="absolute top-0 left-0 h-full bg-app-accent w-[40%] rounded-lg"></div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function QuranPanel() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 bg-app-bg border border-app-border rounded-lg p-2">
        <Search className="w-4 h-4 text-app-text-dim ml-1" />
        <input 
          type="text" 
          placeholder="Search Surah or Ayah..." 
          className="bg-transparent text-sm text-app-text placeholder-app-text-dim outline-none w-full"
        />
      </div>

      <div className="space-y-3">
         <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Auto-Sync via AI</h3>
         <button className="w-full flex items-center justify-center gap-2 bg-app-bg hover:brightness-110 border border-app-border text-app-text rounded-lg p-3 text-sm transition-all group">
            <Wand2 className="w-4 h-4 text-app-accent group-hover:rotate-12 transition-transform" />
            Transcribe from Audio (Whisper)
         </button>
      </div>

      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Manual Selection</h3>
        <div className="grid grid-cols-2 gap-2">
          <select className="bg-app-bg border border-app-border text-sm rounded-lg p-2.5 text-app-text outline-none focus:border-app-accent">
            <option>Al-Mulk</option>
            <option>Yaseen</option>
            <option>Al-Kahf</option>
          </select>
          <div className="flex gap-2">
            <input type="number" placeholder="From" className="bg-app-bg border border-app-border text-sm rounded-lg p-2 text-app-text outline-none w-full focus:border-app-accent text-center" defaultValue="1" />
            <input type="number" placeholder="To" className="bg-app-bg border border-app-border text-sm rounded-lg p-2 text-app-text outline-none w-full focus:border-app-accent text-center" defaultValue="5" />
          </div>
        </div>
        <button className="w-full bg-app-bg hover:brightness-110 text-white rounded-lg p-2.5 text-sm transition-colors font-medium border border-app-border">
            Import Verses
        </button>
      </div>
    </div>
  );
}

function SettingsPanel() {
   return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Typography</h3>
        <div>
          <label className="text-xs text-app-text-dim block mb-1.5">Font Family</label>
          <select className="w-full bg-app-bg border border-app-border text-sm rounded-lg p-2 text-app-text outline-none focus:border-app-accent">
            <option>Uthmanic Hafs</option>
            <option>Amiri Quran</option>
            <option>Noto Naskh Arabic</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="text-xs text-app-text-dim block mb-1.5">Size</label>
            <div className="relative w-full h-1 bg-app-border rounded-lg overflow-hidden">
               <div className="absolute top-0 left-0 h-full bg-white w-[80%] rounded-lg"></div>
            </div>
          </div>
          <div className="w-10 text-right text-xs font-mono text-app-text-dim mt-4">80px</div>
        </div>
      </div>

       <div className="space-y-4">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Text Effect</h3>
        <div className="grid grid-cols-2 gap-2">
           {['Word by Word', 'Fade In', 'Golden Glow', 'Typewriter'].map((ef, i) => (
             <button key={i} className={cn("p-2 rounded-lg text-xs font-medium border transition-colors", i === 1 ? "bg-app-accent text-white border-transparent" : "bg-app-bg border-app-border text-app-text hover:brightness-110")}>
               {ef}
             </button>
           ))}
        </div>
       </div>

    </div>
   )
}

function BackgroundPanel() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Library</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: 'Mosque', url: 'https://images.unsplash.com/photo-1564769625905-50e93615e061?w=200&h=120&fit=crop' },
            { name: 'Kaaba', url: 'https://images.unsplash.com/photo-1565552643952-ec06450f3f26?w=200&h=120&fit=crop' },
            { name: 'Nature', url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=200&h=120&fit=crop' },
            { name: 'Particles', url: 'https://images.unsplash.com/photo-1534796636916-3eaf2837bc28?w=200&h=120&fit=crop' }
          ].map((bg, i) => (
            <div key={i} className="aspect-video bg-app-bg rounded-lg border border-app-border relative overflow-hidden group cursor-pointer">
               <img src={bg.url} alt={bg.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
               <span className="absolute bottom-1 left-2 text-[10px] font-medium text-white drop-shadow-md">{bg.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-4 pt-4 border-t border-app-border">
        <h3 className="text-xs font-semibold text-app-text-dim uppercase tracking-wider">Overlay</h3>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="text-xs text-app-text-dim block mb-1.5">Darken</label>
            <div className="relative w-full h-1 bg-app-border rounded-lg overflow-hidden">
               <div className="absolute top-0 left-0 h-full bg-white w-[60%] rounded-lg"></div>
            </div>
          </div>
          <div className="w-10 text-right text-xs font-mono text-app-text-dim mt-4">60%</div>
        </div>
      </div>
    </div>
  )
}

function ImageIcon(props: any) {
  return <Image {...props} />
}
import { Image } from "lucide-react";
