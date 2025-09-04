import React, { useState, useEffect } from 'react';
import Calendar from './components/Calendar';
import './index.css';
import type { Lesson, ScheduleBlock } from './types/types';
import { format } from 'date-fns';

const mockSchedule: ScheduleBlock[] = [
  {
    startTime: new Date('2025-08-25T08:00:00Z'),
    endTime: new Date('2025-08-25T17:00:00Z'),
  },
];

const mockLessons: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'Математика',
    start: new Date('2025-08-25T13:30:00Z'),
    end: new Date('2025-08-25T14:30:00Z'),
    student: 'Алекс',
    type: 'booked',
  },
  {
    id: 'lesson-2',
    title: 'Физика',
    start: new Date('2025-08-25T15:00:00Z'),
    end: new Date('2025-08-25T15:30:00Z'),
    student: 'Мария',
    type: 'bookedByOther',
  },
  {
    id: 'lesson-3',
    title: 'Химия',
    start: new Date('2025-08-25T16:00:00Z'),
    end: new Date('2025-08-25T17:00:00Z'),
    student: 'Иван',
    type: 'booked',
  },
];

function App() {
  const [startDate, setStartDate] = useState(new Date('2025-08-25T00:00:00Z'));
  const [view, setView] = useState<'day' | '3days' | 'week'>('day');
  const [currentLessons, setCurrentLessons] = useState<Lesson[]>(mockLessons);

  useEffect(() => {
    const handleResize = () => {
      const newView =
        window.innerWidth < 450
          ? 'day'
          : window.innerWidth < 768
            ? '3days'
            : 'week';
      if (newView !== view) {
        setView(newView);
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, [view]);

  const handleDateChange = (newDate: Date) => {
    setStartDate(newDate);
  };

  const handleSlotSelect = (slot: { start: Date; end: Date }) => {
    const lessonTitle = prompt('Введите название занятия:');
    if (lessonTitle) {
      const studentName = prompt('Введите имя студента (необязательно):');
      const newLesson: Lesson = {
        id: Math.random().toString(),
        title: lessonTitle,
        start: slot.start,
        end: slot.end,
        student: studentName || undefined,
        type: 'booked',
      };
      setCurrentLessons((prevLessons) => [...prevLessons, newLesson]);
    }
  };

  const handleLessonClick = (lesson: Lesson, event: React.MouseEvent) => {
    event.preventDefault();
    alert(
      `Занятие: ${lesson.title}\nСтудент: ${lesson.student || 'Не указан'}\nНачало: ${format(lesson.start, 'HH:mm')}\nКонец: ${format(lesson.end, 'HH:mm')}`,
    );
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Расписание преподавателя</h1>
      <Calendar
        startDate={startDate}
        schedule={mockSchedule}
        lessons={currentLessons}
        view={view}
        onDateChange={handleDateChange}
        onSlotSelect={handleSlotSelect}
        onLessonClick={handleLessonClick}
      />
    </div>
  );
}

export default App;
