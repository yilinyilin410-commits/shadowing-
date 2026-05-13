import { forwardRef } from 'react';
import { Mic, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { Transcript } from '../types';

interface TranscriptItemProps {
  transcript: Transcript;
  isActive: boolean;
  onClick: () => void;
  onRecord: () => void;
}

const TranscriptItem = forwardRef<HTMLDivElement, TranscriptItemProps>(
  ({ transcript, isActive, onClick, onRecord }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={false}
        animate={{
          backgroundColor: isActive ? 'rgb(244, 244, 245)' : 'rgb(255, 255, 255)',
          scale: isActive ? 1.02 : 1,
          borderColor: isActive ? 'rgb(59, 130, 246)' : 'rgb(228, 228, 231)',
        }}
        whileHover={{ scale: isActive ? 1.02 : 1.01 }}
        onClick={onClick}
        className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 shadow-sm relative overflow-hidden`}
      >
        {isActive && (
          <motion.div 
            layoutId="active-indicator"
            className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"
          />
        )}
        
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <span className="text-xs font-mono text-zinc-400">
              {transcript.start_time.toFixed(1)}s - {transcript.end_time.toFixed(1)}s
            </span>
            <div className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
              transcript.difficulty === 1 ? 'bg-green-100 text-green-700' :
              transcript.difficulty === 2 ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
              Lvl {transcript.difficulty}
            </div>
          </div>
          
          <p className={`text-lg font-semibold leading-tight ${isActive ? 'text-zinc-900' : 'text-zinc-700'}`}>
            {transcript.english}
          </p>
          
          <p className="text-sm text-zinc-400 font-medium">
            {transcript.chinese}
          </p>

          <div className="flex gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={onClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors"
            >
              <Play size={14} fill="currentColor" /> Repetition
            </button>
            <button
              onClick={onRecord}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 text-zinc-600 rounded-lg text-xs font-bold hover:bg-zinc-200 transition-colors"
            >
              <Mic size={14} /> Record
            </button>
          </div>
        </div>
      </motion.div>
    );
  }
);

TranscriptItem.displayName = 'TranscriptItem';

export default TranscriptItem;
