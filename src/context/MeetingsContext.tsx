import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import {
  AvailabilitySlot,
  MeetingEvent,
  MeetingRequest,
} from '../types';
import {
  CalendarEventMarker,
  createAvailabilitySlot,
  createMeetingRequest,
  deleteAvailabilitySlot,
  getAvailabilityForEntrepreneur,
  getAvailabilityForUser,
  getCalendarEventsForUser,
  getConfirmedMeetingsForUser,
  getIncomingPendingMeetingRequests,
  getMeetingRequestsForEntrepreneur,
  getSentMeetingRequestsForInvestor,
  updateAvailabilitySlot,
  updateMeetingRequestStatus,
} from '../data/meetings';

interface MeetingsContextValue {
  availability: AvailabilitySlot[];
  confirmedMeetings: MeetingEvent[];
  calendarEvents: CalendarEventMarker[];
  meetingRequests: MeetingRequest[];
  pendingIncoming: MeetingRequest[];
  addAvailability: (date: string, startTime: string, endTime: string, notes: string) => void;
  updateAvailability: (slotId: string, updates: Partial<AvailabilitySlot>) => void;
  removeAvailability: (slotId: string) => void;
  toggleAvailability: (slotId: string) => void;
  sendMeetingRequest: (
    requesteeId: string,
    date: string,
    startTime: string,
    endTime: string,
    message: string,
  ) => void;
  respondToMeetingRequest: (requestId: string, status: 'accepted' | 'declined') => void;
  getOpenSlotsForEntrepreneur: (entrepreneurId: string, date: string) => AvailabilitySlot[];
}

const MeetingsContext = createContext<MeetingsContextValue | undefined>(undefined);

export const MeetingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [version, setVersion] = useState(0);

  const refresh = useCallback(() => setVersion(v => v + 1), []);

  const value = useMemo<MeetingsContextValue>(() => {
    void version;
    const userId = user?.id ?? '';
    const availability = userId ? getAvailabilityForUser(userId) : [];
    const confirmedMeetings = userId ? getConfirmedMeetingsForUser(userId) : [];
    const calendarEvents = userId ? getCalendarEventsForUser(userId) : [];
    const meetingRequests = userId
      ? user!.role === 'entrepreneur'
        ? getMeetingRequestsForEntrepreneur(userId)
        : getSentMeetingRequestsForInvestor(userId)
      : [];
    const pendingIncoming = userId ? getIncomingPendingMeetingRequests(userId) : [];

    return {
      availability,
      confirmedMeetings,
      calendarEvents,
      meetingRequests,
      pendingIncoming,
      addAvailability: (date, startTime, endTime, notes) => {
        if (!user) return;
        if (startTime >= endTime) {
          toast.error('End time must be after start time');
          return;
        }
        createAvailabilitySlot(user.id, date, startTime, endTime, notes);
        toast.success('Availability slot added');
        refresh();
      },
      updateAvailability: (slotId, updates) => {
        if (!user) return;
        const updated = updateAvailabilitySlot(slotId, updates);
        if (updated) {
          toast.success('Availability updated');
          refresh();
        }
      },
      removeAvailability: slotId => {
        if (!user) return;
        if (deleteAvailabilitySlot(slotId)) {
          toast.success('Availability slot removed');
          refresh();
        }
      },
      toggleAvailability: slotId => {
        if (!user) return;
        const slot = availability.find(s => s.id === slotId);
        if (!slot) return;
        updateAvailabilitySlot(slotId, { isAvailable: !slot.isAvailable });
        refresh();
      },
      sendMeetingRequest: (requesteeId, date, startTime, endTime, message) => {
        if (!user) return;
        if (startTime >= endTime) {
          toast.error('End time must be after start time');
          return;
        }
        createMeetingRequest(user.id, requesteeId, date, startTime, endTime, message);
        toast.success('Meeting request sent');
        refresh();
      },
      respondToMeetingRequest: (requestId, status) => {
        if (!user) return;
        updateMeetingRequestStatus(requestId, status);
        toast.success(status === 'accepted' ? 'Meeting confirmed' : 'Meeting request declined');
        refresh();
      },
      getOpenSlotsForEntrepreneur: (entrepreneurId, date) =>
        getAvailabilityForEntrepreneur(entrepreneurId).filter(slot => slot.date === date),
    };
  }, [user, version, refresh]);

  return <MeetingsContext.Provider value={value}>{children}</MeetingsContext.Provider>;
};

export const useMeetings = (): MeetingsContextValue => {
  const context = useContext(MeetingsContext);
  if (!context) {
    throw new Error('useMeetings must be used within MeetingsProvider while authenticated');
  }
  return context;
};
