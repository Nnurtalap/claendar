import React from 'react';
import { addDays, format, isSameDay, isWithinInterval } from 'date-fns';
import type { CalendarProps } from '../types/types';

const Calendar: React.FC<CalendarProps> = ({
  startDate,
  onDateChange,
  lessons,
  view,
  slotDuration = 30,
  onSlotSelect,
}) => {
  const handleNavigate = (direction: 'prev' | 'next') => {
    let newDate = new Date(startDate);
    if (view === 'day') {
      newDate = addDays(newDate, direction === 'next' ? 1 : -1);
    } else if (view === '3days') {
      newDate = addDays(newDate, direction === 'next' ? 3 : -3);
    } else {
      newDate = addDays(newDate, direction === 'next' ? 7 : -7);
    }
    onDateChange(newDate);
  };

  const daysInView = view === 'week' ? 7 : view === '3days' ? 3 : 1;
  const days = Array.from({ length: daysInView }, (_, i) =>
    addDays(startDate, i),
  );

  const timeSlots = [];
  for (let i = 0; i < 24 * 60; i += slotDuration) {
    const hours = Math.floor(i / 60);
    const minutes = i % 60;
    timeSlots.push(format(new Date().setHours(hours, minutes), 'HH:mm'));
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => handleNavigate('prev')}
          className="p-2 text-gray-600 rounded-full hover:bg-gray-200"
        >
          &lt;
        </button>
        <h2 className="text-xl font-bold capitalize">{view} View</h2>
        <button
          onClick={() => handleNavigate('next')}
          className="p-2 text-gray-600 rounded-full hover:bg-gray-200"
        >
          &gt;
        </button>
      </div>

      <div className="overflow-x-auto">
        <div
          className={`grid gap-px ${
            view === 'week'
              ? 'grid-cols-[6rem_repeat(7,minmax(0,1fr))]'
              : view === '3days'
                ? 'grid-cols-[6rem_repeat(3,minmax(0,1fr))]'
                : 'grid-cols-[6rem_repeat(1,minmax(0,1fr))]'
          }`}
        >
          {/* Time and Day Headers */}
          <div className="bg-gray-100 p-2 text-center text-sm font-semibold sticky left-0 z-10 hover:bg-opacity-80 transition-colors duration-200"></div>
          {days.map((day, index) => (
            <div
              key={index}
              className="bg-gray-100 p-2 text-center text-sm font-semibold"
            >
              {format(day, 'EEE d')}
            </div>
          ))}

          {timeSlots.map((slot, slotIndex) => (
            <React.Fragment key={slotIndex}>
              <div className=" bg-gray-100 p-2 text-sm text-right sticky left-0 z-10 hover:bg-opacity-80 transition-colors duration-200">
                {slot}
              </div>
              {days.map((day, dayIndex) => {
                const slotStart = new Date(day);
                const [hours, minutes] = slot.split(':').map(Number);
                slotStart.setHours(hours, minutes, 0, 0);
                const slotEnd = new Date(
                  slotStart.getTime() + slotDuration * 60000,
                );

                const bookedLesson = lessons.find((lesson) => {
                  return (
                    isSameDay(lesson.start, slotStart) &&
                    isWithinInterval(slotStart, {
                      start: lesson.start,
                      end: lesson.end,
                    })
                  );
                });

                const isBooked = !!bookedLesson;
                const slotClass = isBooked ? 'bg-red-300' : 'bg-green-200';

                return (
                  <div
                    key={`${dayIndex}-${slotIndex}`}
                    className={`h-12 border border-gray-200 cursor-pointer 
                      transition-colors duration-200
                      ${slotClass} 
                      ${isBooked ? 'hover:bg-red-400' : 'hover:bg-green-300'}
                      relative
                    `}
                    onClick={() => {
                      if (onSlotSelect && !isBooked) {
                        const lessonTitle = prompt('Введите название задания:');

                        if (lessonTitle) {
                          onSlotSelect({
                            id: Math.random().toString(),
                            start: slotStart,
                            end: slotEnd,
                            title: lessonTitle,
                          });
                        }
                      }
                    }}
                  >
                    {isBooked && (
                      <div className="absolute top-0 left-0 w-full h-full p-1 text-xs text-gray-800 overflow-hidden">
                        {bookedLesson.title}
                      </div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
