import { motion } from "motion/react";
import { Maximize2 } from "lucide-react";

export default function Canvas() {
  return (
    <>
      <div className="absolute top-4 right-4 bg-black/50 px-3 py-1.5 rounded-[20px] text-xs border border-app-border z-10 text-white">
        9:16 (TikTok / Reels)
      </div>

      <div className="relative w-[280px] h-[498px] bg-black rounded-[32px] border-[8px] border-[#222] overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] flex items-center justify-center shrink-0">
        
        {/* Simulated Video Canvas */}
        <img 
          src="https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000&auto=format&fit=crop" 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40 pointer-events-none" />

        {/* Simulated Quran Text */}
        <div className="relative z-10 p-8 flex flex-col items-center justify-center text-center w-full h-full">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[28px] font-['Amiri'] text-white mb-5 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] leading-[1.6]"
            dir="rtl"
          >
            وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا
          </motion.p>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xs text-white/70 font-sans"
            dir="rtl"
          >
            سورة الطلاق - آية ٣
          </motion.p>
        </div>

        {/* UI overlay */}
        <div className="absolute bottom-10 right-5 flex flex-col gap-[15px] opacity-80 z-20">
          <div className="w-8 h-8 bg-white/20 rounded-full" />
          <div className="w-8 h-8 bg-white/20 rounded-full" />
        </div>
      </div>
    </>
  );
}
