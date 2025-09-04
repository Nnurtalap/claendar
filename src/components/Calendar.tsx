import React from 'react';
import {
  addDays,
  format,
  isSameDay,
  isWithinInterval,
  startOfDay,
  setHours,
  setMinutes,
} from 'date-fns';
import type { CalendarProps } from '../types/types';

const Calendar: React.FC<CalendarProps> = ({
  startDate,
  onDateChange,
  schedule,
  lessons,
  view,
  slotDuration = 30,
  onSlotSelect,
  onLessonClick,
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

  const startDay = startOfDay(startDate);
  const daysInView = view === 'week' ? 7 : view === '3days' ? 3 : 1;
  const days = Array.from({ length: daysInView }, (_, i) =>
    addDays(startDay, i),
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
        <h2 className="text-xl font-bold capitalize">
          {view === 'day' ? format(startDate, 'EEE, MMM d') : `${view} View`}
        </h2>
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
          <div className="bg-gray-100 p-2 text-center text-sm font-semibold sticky left-0 z-10"></div>
          {days.map((day, index) => (
            <div
              key={index}
              className="bg-gray-100 p-2 text-center text-sm font-semibold"
            >
              {format(day, 'EEE d')}
            </div>
          ))}

          {timeSlots.map((slotTimeStr, slotIndex) => (
            <React.Fragment key={slotIndex}>
              <div className="bg-gray-100 p-2 text-sm text-right sticky left-0 z-10">
                {slotTimeStr}
              </div>
              {days.map((day, dayIndex) => {
                const currentSlotStart = setMinutes(
                  setHours(day, parseInt(slotTimeStr.split(':')[0])),
                  parseInt(slotTimeStr.split(':')[1]),
                );
                const currentSlotEnd = new Date(
                  currentSlotStart.getTime() + slotDuration * 60000,
                );

                const isInSchedule = schedule.some(
                  (block) =>
                    isSameDay(block.startTime, currentSlotStart) &&
                    isWithinInterval(currentSlotStart, {
                      start: block.startTime,
                      end: block.endTime,
                    }),
                );

                const bookedLesson = lessons.find(
                  (lesson) =>
                    isSameDay(lesson.start, currentSlotStart) &&
                    isWithinInterval(currentSlotStart, {
                      start: lesson.start,
                      end: lesson.end,
                    }),
                );

                const isBooked = !!bookedLesson;
                const isBookedByOther =
                  isBooked && bookedLesson?.type === 'bookedByOther';

                let slotClass = '';
                let isClickable = false;
                let lessonInfo = null;

                if (!isInSchedule) {
                  slotClass = 'bg-gray-100';
                } else if (isBooked) {
                  slotClass = isBookedByOther ? 'bg-orange-300' : 'bg-red-300';
                  isClickable = !isBookedByOther;
                  lessonInfo = (
                    <div className="absolute top-0 left-0 w-full h-full p-1 text-xs text-gray-800 overflow-hidden">
                      {bookedLesson?.title}
                      <br />
                      <span className="font-bold">
                        {format(bookedLesson?.start, 'HH:mm')}
                      </span>{' '}
                      - {format(bookedLesson?.end, 'HH:mm')}
                    </div>
                  );
                } else {
                  slotClass = 'bg-green-200';
                  isClickable = true;
                }

                const hoverClass = isBookedByOther
                  ? 'hover:bg-orange-400'
                  : isBooked
                    ? 'hover:bg-red-400'
                    : 'hover:bg-green-300';

                return (
                  <div
                    key={`${dayIndex}-${slotIndex}`}
                    className={`
                      h-12 border border-gray-200
                      transition-colors duration-200
                      ${slotClass}
                      ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}
                      ${isInSchedule || isBooked ? hoverClass : ''}
                      relative flex items-center justify-center text-center
                    `}
                    onClick={(e) => {
                      if (
                        onLessonClick &&
                        bookedLesson &&
                        bookedLesson.type === 'booked'
                      ) {
                        onLessonClick(bookedLesson, e);
                      } else if (onSlotSelect && !isBooked && isInSchedule) {
                        onSlotSelect({
                          start: currentSlotStart,
                          end: currentSlotEnd,
                        });
                      }
                    }}
                  >
                    {lessonInfo}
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
