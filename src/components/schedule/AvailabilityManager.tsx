import React, { useState } from 'react';
import { format } from 'date-fns';
import { Plus, Pencil } from 'lucide-react';
import { AvailabilitySlot } from '../../types';
import { useMeetings } from '../../context/MeetingsContext';
import { AvailabilitySlotCard } from './AvailabilitySlotCard';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface AvailabilityManagerProps {
  selectedDate: Date;
  slotsForDate: AvailabilitySlot[];
}

export const AvailabilityManager: React.FC<AvailabilityManagerProps> = ({
  selectedDate,
  slotsForDate,
}) => {
  const { addAvailability, updateAvailability, removeAvailability, toggleAvailability } =
    useMeetings();

  const [formDate, setFormDate] = useState(format(selectedDate, 'yyyy-MM-dd'));
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const [notes, setNotes] = useState('Available for investor meetings');

  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editStartTime, setEditStartTime] = useState('09:00');
  const [editEndTime, setEditEndTime] = useState('10:00');
  const [editNotes, setEditNotes] = useState('');

  React.useEffect(() => {
    setFormDate(format(selectedDate, 'yyyy-MM-dd'));
  }, [selectedDate]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addAvailability(formDate, startTime, endTime, notes);
    setNotes('Available for investor meetings');
  };

  const startEdit = (slotId: string) => {
    const slot = slotsForDate.find(s => s.id === slotId);
    if (!slot) return;
    setEditingSlotId(slotId);
    setEditDate(slot.date);
    setEditStartTime(slot.startTime);
    setEditEndTime(slot.endTime);
    setEditNotes(slot.notes);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlotId) return;
    updateAvailability(editingSlotId, {
      date: editDate,
      startTime: editStartTime,
      endTime: editEndTime,
      notes: editNotes,
    });
    setEditingSlotId(null);
  };

  return (
    <div className="space-y-6">
      <div className="card-base p-6">
        <div className="flex items-center gap-2 mb-4">
          <Plus size={18} className="text-primary-600" />
          <h2 className="text-heading-sm text-slate-900">Add availability</h2>
        </div>
        <form className="space-y-4" onSubmit={handleAdd}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Date"
              type="date"
              value={formDate}
              onChange={e => setFormDate(e.target.value)}
              fullWidth
            />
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
          <Input label="Notes" value={notes} onChange={e => setNotes(e.target.value)} fullWidth />
          <Button type="submit" fullWidth>
            Add availability slot
          </Button>
        </form>
      </div>

      <div className="card-base p-6">
        <h3 className="text-heading-sm text-slate-900 mb-4">
          Slots on {format(selectedDate, 'MMMM d, yyyy')}
        </h3>
        {slotsForDate.length > 0 ? (
          <div className="space-y-3">
            {slotsForDate.map(slot => (
              <AvailabilitySlotCard
                key={slot.id}
                slot={slot}
                onToggleAvailability={toggleAvailability}
                onEdit={startEdit}
                onDelete={removeAvailability}
              />
            ))}
          </div>
        ) : (
          <p className="text-body-sm text-slate-500 text-center py-6 rounded-xl bg-slate-50">
            No availability on this date. Add a slot above or pick another day on the calendar.
          </p>
        )}

        {editingSlotId && (
          <div className="mt-6 rounded-xl border border-primary-200 bg-primary-50 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Pencil size={16} className="text-primary-700" />
              <h4 className="text-base font-semibold text-primary-900">Edit slot</h4>
            </div>
            <form className="space-y-4" onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Date"
                  type="date"
                  value={editDate}
                  onChange={e => setEditDate(e.target.value)}
                  fullWidth
                />
                <Input
                  label="Start time"
                  type="time"
                  value={editStartTime}
                  onChange={e => setEditStartTime(e.target.value)}
                  fullWidth
                />
                <Input
                  label="End time"
                  type="time"
                  value={editEndTime}
                  onChange={e => setEditEndTime(e.target.value)}
                  fullWidth
                />
              </div>
              <Input
                label="Notes"
                value={editNotes}
                onChange={e => setEditNotes(e.target.value)}
                fullWidth
              />
              <div className="flex flex-col sm:flex-row gap-3">
                <Button type="submit" fullWidth>
                  Save changes
                </Button>
                <Button type="button" variant="outline" fullWidth onClick={() => setEditingSlotId(null)}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
