import { Play, Pause, SkipBack, SkipForward, ZoomIn, ZoomOut, Maximize, FileAudio, Type } from "lucide-react";
import { cn } from "../lib/utils";

interface TimelineProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  currentTime: number;
  setCurrentTime: (time: number) => void;
}

export default function Timeline({ isPlaying, setIsPlaying, currentTime }: TimelineProps) {
  return (
    <div className="bg-app-card border-t border-app-border flex flex-col shrink-0 z-10 font-sans col-start-1 col-end-4 row-start-3 row-end-4">
      
      {/* Timeline Toolbar */}
      <div className="h-10 border-b border-app-border flex items-center justify-between px-4 bg-app-card/80">
        <div className="flex items-center gap-1">
          <button className="p-1.5 hover:bg-app-bg rounded text-app-text-dim hover:text-white transition-colors">
            <SkipBack className="w-4 h-4" />
          </button>
          <button 
            className="p-1.5 hover:bg-app-bg rounded text-white transition-colors mx-1"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current" />}
          </button>
          <button className="p-1.5 hover:bg-app-bg rounded text-app-text-dim hover:text-white transition-colors">
            <SkipForward className="w-4 h-4" />
          </button>
          <div className="text-xs font-mono text-app-accent ml-3 bg-app-bg px-2 py-1 rounded">
            {formatTime(currentTime)} / 00:01:23:14
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-app-bg rounded text-app-text-dim transition-colors">
            <ZoomOut className="w-4 h-4" />
          </button>
          <div className="w-24 h-1 bg-app-border rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-app-text-dim rounded-full" />
          </div>
          <button className="p-1.5 hover:bg-app-bg rounded text-app-text-dim transition-colors">
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="w-px h-4 bg-app-border mx-2" />
          <button className="p-1.5 hover:bg-app-bg rounded text-app-text-dim transition-colors">
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Timeline Tracks */}
      <div className="flex-1 overflow-auto relative">
        {/* Playhead indicator */}
        <div className="absolute top-0 bottom-0 left-32 w-px bg-red-500 z-50">
          <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[6px] border-t-red-500 absolute -top-1 -ml-[4px]" />
        </div>

        <div className="min-w-[800px] h-full flex flex-col pt-2 pb-6 px-4 gap-1">
          {/* Track 1: Text */}
          <div className="flex items-center gap-2">
            <div className="w-24 shrink-0 flex items-center justify-between px-2 text-[10px] text-app-text-dim font-medium">
              <span className="flex items-center gap-1.5"><Type className="w-3 h-3" /> Text 1</span>
            </div>
            <div className="flex-1 h-9 bg-white/5 rounded flex items-center relative overflow-hidden group">
              <div className="absolute left-8 w-48 h-7 bg-app-accent/20 border border-app-accent rounded flex items-center px-2 group-hover:bg-app-accent/30 transition-colors cursor-pointer">
                <span className="text-[10px] text-app-accent truncate text-right w-full font-['Amiri']" dir="rtl">وَقُلِ اعْمَلُوا</span>
              </div>
              <div className="absolute left-60 w-32 h-7 bg-app-accent/20 border border-app-accent rounded flex items-center px-2 group-hover:bg-app-accent/30 transition-colors cursor-pointer">
                <span className="text-[10px] text-app-accent truncate text-right w-full font-['Amiri']" dir="rtl">فَسَيَرَى اللَّهُ</span>
              </div>
            </div>
          </div>
          
          {/* Track 2: Audio */}
          <div className="flex items-center gap-2 mt-1">
            <div className="w-24 shrink-0 flex items-center justify-between px-2 text-[10px] text-app-text-dim font-medium">
              <span className="flex items-center gap-1.5"><FileAudio className="w-3 h-3" /> Audio</span>
            </div>
            <div className="flex-1 h-12 bg-white/5 rounded flex items-center relative overflow-hidden group">
              <div className="absolute left-2 w-96 h-10 bg-app-accent/20 border border-app-accent/50 rounded flex items-center justify-center overflow-hidden cursor-pointer group-hover:bg-app-accent/30 transition-colors">
                {/* Simulated Audio Waveform */}
                <div className="flex items-end gap-[1px] h-full w-full opacity-50 absolute left-0 right-0 px-1">
                  {Array.from({ length: 60 }).map((_, i) => (
                    <div key={i} className="flex-1 bg-app-accent rounded-t-sm" style={{ height: `${Math.max(10, Math.random() * 100)}%` }} />
                  ))}
                </div>
                <span className="text-[10px] text-white relative z-10 font-medium drop-shadow-md">Recitation_AlMulk.mp3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTime(seconds: number) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 100);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
}
