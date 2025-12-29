
import React from 'react';
import { SocialPost } from '../types';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

interface CalendarViewProps {
  posts: SocialPost[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ posts }) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  
  // Generating a simple 35-day grid for demo purposes
  const calendarDays = Array.from({ length: 35 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - today.getDay() + i);
    return d;
  });

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'instagram': return <Instagram size={12} className="text-pink-500" />;
      case 'twitter': return <Twitter size={12} className="text-blue-400" />;
      case 'linkedin': return <Linkedin size={12} className="text-blue-700" />;
      case 'facebook': return <Facebook size={12} className="text-blue-600" />;
      default: return null;
    }
  };

  const getPostsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return posts.filter(p => p.scheduledDate === dateStr);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">
          {today.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><ChevronLeft size={20}/></button>
          <button className="px-4 py-2 text-sm font-bold bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors">Today</button>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><ChevronRight size={20}/></button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-slate-100">
        {days.map(day => (
          <div key={day} className="py-3 text-center text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-50/50">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 grid-rows-5">
        {calendarDays.map((date, i) => {
          const datePosts = getPostsForDate(date);
          const isToday = date.toDateString() === today.toDateString();
          const isCurrentMonth = date.getMonth() === today.getMonth();

          return (
            <div key={i} className={`min-h-[120px] p-2 border-r border-b border-slate-100 transition-colors hover:bg-slate-50/50 ${!isCurrentMonth ? 'bg-slate-50/30' : ''}`}>
              <div className={`text-sm font-medium mb-2 inline-flex items-center justify-center w-7 h-7 rounded-full ${isToday ? 'bg-indigo-600 text-white' : isCurrentMonth ? 'text-slate-700' : 'text-slate-300'}`}>
                {date.getDate()}
              </div>
              
              <div className="space-y-1">
                {datePosts.map(post => (
                  <div key={post.id} className="p-1.5 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center gap-2 cursor-pointer hover:bg-indigo-100 transition-all">
                    {getPlatformIcon(post.platform)}
                    <span className="text-[10px] font-bold text-indigo-700 truncate">{post.caption.substring(0, 15)}...</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;
