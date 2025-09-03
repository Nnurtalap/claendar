// src/types/types.ts

export type Lesson = {
  id: string; // Уникальный ID для ключей и идентификации
  title: string;
  start: Date;
  end: Date;
};

export type CalendarProps = {
  startDate: Date;
  lessons: Lesson[];
  view: 'day' | '3days' | 'week';
  onDateChange: (date: Date) => void;
  onSlotSelect?: (lesson: Lesson) => void;
  slotDuration?: number;
};
