import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { MeetingEvent } from '../../types';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';

interface ConfirmedMeetingsPanelProps {
  meetings: MeetingEvent[];
  limit?: number;
  showViewAll?: boolean;
  emptyMessage?: string;
}

export const ConfirmedMeetingsPanel: React.FC<ConfirmedMeetingsPanelProps> = ({
  meetings,
  limit = 3,
  showViewAll = true,
  emptyMessage = 'No confirmed meetings yet. Open Schedule to book or accept a meeting.',
}) => {
  const displayed = meetings.slice(0, limit);

  return (
    <Card>
      <CardHeader className="border-gray-100 bg-gradient-to-r from-slate-50 to-transparent flex flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar size={18} className="text-primary-600" />
          <h2 className="text-heading-sm text-slate-900">Confirmed meetings</h2>
        </div>
        {showViewAll && (
          <Link to="/schedule">
            <Button variant="ghost" size="sm" rightIcon={<ArrowRight size={16} />}>
              Schedule
            </Button>
          </Link>
        )}
      </CardHeader>
      <CardBody>
        {displayed.length > 0 ? (
          <div className="space-y-3">
            {displayed.map(meeting => (
              <div
                key={meeting.id}
                className="rounded-xl bg-slate-50 p-4 border border-slate-200 hover:bg-slate-100 transition-colors"
              >
                <p className="text-body-sm text-slate-500">
                  {meeting.date} · {meeting.startTime} – {meeting.endTime}
                </p>
                <p className="text-base font-semibold text-slate-900 mt-1">{meeting.title}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-body-sm text-slate-500">{emptyMessage}</p>
        )}
      </CardBody>
    </Card>
  );
};
