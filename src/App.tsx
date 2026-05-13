import { useRef, useState } from 'react';
import { Layout, MessageSquare, ListVideo } from 'lucide-react';
import VideoPlayer from './components/VideoPlayer';
import TranscriptList from './components/TranscriptList';
import transcriptsData from './data.json';
import { Transcript } from './types';

// Using a high-quality sample video for the MVP
const SAMPLE_VIDEO_URL = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

export default function App() {
  const [currentTime, setCurrentTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const transcripts: Transcript[] = transcriptsData;

  const handleTimeUpdate = (time: number) => {
    setCurrentTime(time);
  };

  const handleTranscriptClick = (startTime: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = startTime;
      videoRef.current.play();
    }
  };

  const handleRecordItem = (id: number) => {
    console.log('Record for id:', id);
    // Recording logic will be implemented in the next step
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col font-sans">
      {/* Header */}
      <header className="h-16 border-b border-zinc-200 bg-white flex items-center px-8 justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <ListVideo className="text-white" size={20} />
          </div>
          <h1 className="font-bold text-lg tracking-tight text-zinc-900">Shadowing Pulse</h1>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium text-zinc-500">
          <button className="hover:text-blue-600 transition-colors">Courses</button>
          <button className="hover:text-blue-600 transition-colors">History</button>
          <button className="px-4 py-2 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-all">Sign In</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1600px] mx-auto w-full p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Col: Video Section */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          <div className="sticky top-24">
            <VideoPlayer 
              src={SAMPLE_VIDEO_URL} 
              onTimeUpdate={handleTimeUpdate}
              videoRef={videoRef}
            />
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-2 text-zinc-500">
                <Layout size={18} />
                <span className="text-sm font-semibold uppercase tracking-wider">Lesson Information</span>
              </div>
              <h2 className="text-3xl font-bold text-zinc-900 leading-tight">Mastering Daily Conversation: Introduction to Shadowing</h2>
              <p className="text-zinc-600 leading-relaxed max-w-2xl">
                In this lesson, we will cover the basics of communication and how shadowing can drastically accelerate your language acquisition process.
              </p>
              
              <div className="flex gap-4 pt-2">
                <div className="bg-white px-4 py-3 rounded-2xl border border-zinc-200 shadow-sm flex-1">
                  <span className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Words Count</span>
                  <span className="text-xl font-bold text-zinc-900">482</span>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl border border-zinc-200 shadow-sm flex-1">
                  <span className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Avg. Difficulty</span>
                  <span className="text-xl font-bold text-zinc-900">Intermediate</span>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl border border-zinc-200 shadow-sm flex-1">
                  <span className="block text-[10px] font-bold text-zinc-400 uppercase mb-1">Completed</span>
                  <span className="text-xl font-bold text-zinc-900">12%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Transcript Section */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2 text-zinc-900">
              <MessageSquare size={18} />
              <span className="font-bold">Transcript</span>
            </div>
            <span className="text-xs font-medium text-zinc-400">{transcripts.length} Sentences</span>
          </div>
          
          <div className="bg-white rounded-[2rem] border border-zinc-200 shadow-xl overflow-hidden">
            <TranscriptList 
              transcripts={transcripts} 
              currentTime={currentTime}
              onItemClick={handleTranscriptClick}
              onRecordItem={handleRecordItem}
            />
          </div>
        </div>

      </main>
    </div>
  );
}
