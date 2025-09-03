import { useState } from 'react';
import Calendar from './components/Calendar';
import './index.css';
import type { Lesson } from './types/types';

function App() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [startDate, setStartDate] = useState(new Date());
  const [view, setView] = useState<'day' | '3days' | 'week'>('day');

  const handleDateChange = (newDate: Date) => {
    setStartDate(newDate);
  };

  const handleAddLesson = (newLesson: Lesson) => {
    setLessons((prevLessons) => [...prevLessons, newLesson]);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4 ">React Calendar</h1>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setView('day')}
          className={`px-4 py-2 rounded ${view === 'day' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
        >
          Day
        </button>
        <button
          onClick={() => setView('3days')}
          className={`px-4 py-2 rounded ${view === '3days' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
        >
          3 Days
        </button>
        <button
          onClick={() => setView('week')}
          className={`px-4 py-2 rounded ${view === 'week' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-800'}`}
        >
          Week
        </button>
      </div>

      <Calendar
        startDate={startDate}
        lessons={lessons}
        view={view}
        onDateChange={handleDateChange}
        onSlotSelect={handleAddLesson}
      />
    </div>
  );
}

export default App;
