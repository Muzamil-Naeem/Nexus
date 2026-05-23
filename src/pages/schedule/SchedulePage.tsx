import React, { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Clock, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useMeetings } from '../../context/MeetingsContext';
import { PageHeader } from '../../components/layout/PageHeader';
import { ScheduleCalendar } from '../../components/schedule/ScheduleCalendar';
import { AvailabilityManager } from '../../components/schedule/AvailabilityManager';
import { MeetingRequestForm } from '../../components/schedule/MeetingRequestForm';
import { MeetingRequestCard } from '../../components/schedule/MeetingRequestCard';
import { ConfirmedMeetingsPanel } from '../../components/schedule/ConfirmedMeetingsPanel';
import { Badge } from '../../components/ui/Badge';

export const SchedulePage: React.FC = () => {
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date());

  const {
    availability,
    confirmedMeetings,
    calendarEvents,
    meetingRequests,
    pendingIncoming,
    respondToMeetingRequest,
  } = useMeetings();

  if (!user) return null;

  const selectedDateKey = format(selectedDate, 'yyyy-MM-dd');
  const availabilityForDate = availability.filter(slot => slot.date === selectedDateKey);
  const pendingCount = meetingRequests.filter(r => r.status === 'pending').length;

  return (
    <div className="page-content">
      <PageHeader
        title="Meeting Schedule"
        description="Manage availability, send requests, and confirm meetings with your network."
        info="Manage availability slots, view confirmed meetings, and send/respond to meeting requests. Use the calendar to pick dates and the panels to manage requests."
        size="large"
      />

      <div className="grid-stats-3">
        <div className="card-base p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-slate-500">Confirmed meetings</p>
            <CalendarIcon className="text-primary-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">{confirmedMeetings.length}</p>
        </div>
        <div className="card-base p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-slate-500">Available slots</p>
            <Clock className="text-secondary-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">{availability.filter(s => s.isAvailable).length}</p>
        </div>
        <div className="card-base p-5">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-slate-500">Pending requests</p>
            <Send className="text-accent-600" />
          </div>
          <p className="text-3xl font-bold text-slate-900">{pendingCount}</p>
        </div>
      </div>

      <ScheduleCalendar
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        events={calendarEvents}
        slotCountForDate={availabilityForDate.length}
      />

      <div className="grid-detail-3">
        <div className="detail-main space-y-6">
          <AvailabilityManager selectedDate={selectedDate} slotsForDate={availabilityForDate} />

          <ConfirmedMeetingsPanel
            meetings={confirmedMeetings}
            limit={5}
            showViewAll={false}
            emptyMessage="No confirmed meetings yet. Accept a request or wait for a response to yours."
          />
        </div>

        <aside className="detail-aside space-y-6">
          {user.role === 'investor' && <MeetingRequestForm selectedDate={selectedDate} />}

          <div className="card-base p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-heading-sm text-slate-900">
                {user.role === 'entrepreneur' ? 'Incoming requests' : 'Your requests'}
              </h2>
              <Badge variant="accent">{meetingRequests.length}</Badge>
            </div>

            {user.role === 'entrepreneur' && pendingIncoming.length > 0 && (
              <p className="text-body-sm text-slate-600 mb-4">
                {pendingIncoming.length} request{pendingIncoming.length === 1 ? '' : 's'} need your response
              </p>
            )}

            {meetingRequests.length > 0 ? (
              <div className="space-y-4">
                {meetingRequests.map(request => (
                  <MeetingRequestCard
                    key={request.id}
                    request={request}
                    currentUserId={user.id}
                    onAction={respondToMeetingRequest}
                  />
                ))}
              </div>
            ) : (
              <p className="text-body-sm text-slate-500 text-center py-6 rounded-xl bg-slate-50">
                {user.role === 'investor'
                  ? 'No meeting requests sent yet. Pick a startup and propose a time.'
                  : 'No meeting requests yet. Investors can request time from your open slots.'}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
