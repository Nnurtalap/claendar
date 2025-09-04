export type ScheduleBlock = {
  startTime: Date;
  endTime: Date;
};

export type Lesson = {
  id: string;
  title: string;
  start: Date;
  end: Date;
  student?: string;
  type: 'booked' | 'bookedByOther';
};

export type CalendarProps = {
  startDate: Date;
  schedule: ScheduleBlock[];
  lessons: Lesson[];
  view: 'day' | '3days' | 'week';
  onDateChange: (date: Date) => void;
  onSlotSelect?: (slot: { start: Date; end: Date }) => void;
  onLessonClick?: (lesson: Lesson, event: React.MouseEvent) => void;
  slotDuration?: number;
};
