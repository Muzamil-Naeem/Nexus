import React, { useState } from 'react';
import { format } from 'date-fns';
import { Send } from 'lucide-react';
import { entrepreneurs } from '../../data/users';
import { useMeetings } from '../../context/MeetingsContext';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';

interface MeetingRequestFormProps {
  selectedDate: Date;
}

export const MeetingRequestForm: React.FC<MeetingRequestFormProps> = ({ selectedDate }) => {
  const { sendMeetingRequest, getOpenSlotsForEntrepreneur } = useMeetings();
  const [entrepreneurId, setEntrepreneurId] = useState(entrepreneurs[0]?.id ?? '');
  const [startTime, setStartTime] = useState('10:00');
  const [endTime, setEndTime] = useState('10:30');
  const [message, setMessage] = useState(
    'I would love to schedule a quick introduction call to learn more about your startup.',
  );

  const dateKey = format(selectedDate, 'yyyy-MM-dd');
  const entrepreneurSlots = entrepreneurId
    ? getOpenSlotsForEntrepreneur(entrepreneurId, dateKey)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entrepreneurId) return;
    sendMeetingRequest(entrepreneurId, dateKey, startTime, endTime, message);
    setMessage(
      'I would love to schedule a quick introduction call to learn more about your startup.',
    );
  };

  const applySlot = (slotStart: string, slotEnd: string) => {
    setStartTime(slotStart);
    setEndTime(slotEnd);
  };

  return (
    <div className="card-base p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-heading-sm text-slate-900">Send meeting request</h2>
        <Send className="text-accent-600" size={20} />
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="label-base">Startup</label>
          <select
            value={entrepreneurId}
            onChange={e => setEntrepreneurId(e.target.value)}
            className="input-base w-full border-2 border-gray-300"
          >
            {entrepreneurs.map(entrepreneur => (
              <option key={entrepreneur.id} value={entrepreneur.id}>
                {entrepreneur.startupName} — {entrepreneur.name}
              </option>
            ))}
          </select>
        </div>

        <p className="text-body-sm text-slate-600">
          Proposed date: <strong>{format(selectedDate, 'EEEE, MMMM d, yyyy')}</strong>
        </p>

        {entrepreneurSlots.length > 0 && (
          <div>
            <p className="text-label-lg text-slate-700 mb-2">Their open slots this day</p>
            <div className="flex flex-wrap gap-2">
              {entrepreneurSlots.map(slot => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => applySlot(slot.startTime, slot.endTime)}
                  className="rounded-lg border border-secondary-200 bg-secondary-50 px-3 py-1.5 text-sm text-secondary-800 hover:bg-secondary-100 transition-colors"
                >
                  {slot.startTime} – {slot.endTime}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start time"
            type="time"
            value={startTime}
            onChange={e => setStartTime(e.target.value)}
            fullWidth
          />
          <Input
            label="End time"
            type="time"
            value={endTime}
            onChange={e => setEndTime(e.target.value)}
            fullWidth
          />
        </div>

        <Input
          label="Message"
          value={message}
          onChange={e => setMessage(e.target.value)}
          fullWidth
        />

        <div className="flex items-center justify-between">
          <Badge variant="warning">Awaiting entrepreneur response</Badge>
          <Button type="submit" leftIcon={<Send size={16} />}>
            Send request
          </Button>
        </div>
      </form>
    </div>
  );
};
