import { useRef, useEffect } from 'react';
import { Transcript } from '../types';
import TranscriptItem from './TranscriptItem';

interface TranscriptListProps {
  transcripts: Transcript[];
  currentTime: number;
  onItemClick: (startTime: number) => void;
  onRecordItem: (id: number) => void;
}

export default function TranscriptList({
  transcripts,
  currentTime,
  onItemClick,
  onRecordItem,
}: TranscriptListProps) {
  const activeItemRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Find the currently active transcript
  const activeTranscript = transcripts.find(
    (t) => currentTime >= t.start_time && currentTime <= t.end_time
  );

  // Auto-scroll logic
  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeTranscript?.id]);

  return (
    <div 
      ref={containerRef}
      className="h-[calc(100vh-120px)] overflow-y-auto px-4 py-2 space-y-4 scroll-smooth hide-scrollbar"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      
      {transcripts.map((transcript) => {
        const isActive = activeTranscript?.id === transcript.id;
        return (
          <TranscriptItem
            key={transcript.id}
            ref={isActive ? activeItemRef : null}
            transcript={transcript}
            isActive={isActive}
            onClick={() => onItemClick(transcript.start_time)}
            onRecord={() => onRecordItem(transcript.id)}
          />
        );
      })}
    </div>
  );
}
