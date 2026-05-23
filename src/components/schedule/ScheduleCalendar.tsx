import React from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { format, isSameDay, parseISO } from 'date-fns';
import { CalendarEventMarker } from '../../data/meetings';

interface ScheduleCalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  events: CalendarEventMarker[];
  slotCountForDate?: number;
}

const eventDotClass: Record<CalendarEventMarker['type'], string> = {
  meeting: 'bg-primary-600',
  availability: 'bg-secondary-600',
  pending: 'bg-accent-500',
};

export const ScheduleCalendar: React.FC<ScheduleCalendarProps> = ({
  selectedDate,
  onDateChange,
  events,
  slotCountForDate = 0,
}) => {
  const tileContent = ({ date, view }: { date: Date; view: string }) => {
    if (view !== 'month') return null;
    const dayEvents = events.filter(event => {
      try {
        const eventDate = parseISO(event.date);
        return isSameDay(eventDate, date);
      } catch {
        return false;
      }
    });
    if (dayEvents.length === 0) return null;

    const types = Array.from(new Set(dayEvents.map(e => e.type)));

    return (
      <div className="mt-2 flex justify-center gap-1" title={dayEvents.map(e => e.title).join(', ')}>
        {types.map(type => (
          <span key={type} className={`h-2 w-2 rounded-full ${eventDotClass[type]}`} />
        ))}
      </div>
    );
  };

  return (
    <div className="card-base p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-heading-sm text-slate-900">Calendar</h2>
          <p className="text-body-sm text-slate-500 mt-0.5">
            {format(selectedDate, 'MMMM d, yyyy')} · {slotCountForDate} availability slot
            {slotCountForDate === 1 ? '' : 's'}
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-primary-600" /> Meeting
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-secondary-600" /> Open
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-accent-500" /> Pending
          </span>
        </div>
      </div>
      <Calendar
        onChange={value => onDateChange(value instanceof Date ? value : new Date())}
        value={selectedDate}
        tileContent={tileContent}
        calendarType="iso8601"
        className="react-calendar"
      />
    </div>
  );
};
