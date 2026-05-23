import { AvailabilitySlot, MeetingEvent, MeetingRequest, MeetingStatus } from '../types';
import { entrepreneurs, investors } from './users';

const STORAGE_KEY = 'business_nexus_meetings';

const defaultAvailabilitySlots: AvailabilitySlot[] = [
  {
    id: 'slot1',
    userId: 'e1',
    date: '2026-05-20',
    startTime: '10:00',
    endTime: '11:00',
    notes: 'Intro call: AI product demo',
    isAvailable: true,
  },
  {
    id: 'slot2',
    userId: 'e1',
    date: '2026-05-21',
    startTime: '14:00',
    endTime: '15:00',
    notes: 'Open office hours',
    isAvailable: true,
  },
  {
    id: 'slot3',
    userId: 'e3',
    date: '2026-05-22',
    startTime: '09:30',
    endTime: '10:30',
    notes: 'HealthPulse product walkthrough',
    isAvailable: true,
  },
  {
    id: 'slot4',
    userId: 'i1',
    date: '2026-05-20',
    startTime: '11:00',
    endTime: '11:30',
    notes: 'Investor check-in',
    isAvailable: true,
  },
];

const defaultMeetingRequests: MeetingRequest[] = [
  {
    id: 'mr1',
    requesterId: 'i1',
    requesteeId: 'e1',
    date: '2026-05-20',
    startTime: '10:00',
    endTime: '10:30',
    message: 'Can we review TechWave AI metrics and growth plan?',
    status: 'accepted',
    createdAt: '2026-05-15T08:00:00Z',
  },
  {
    id: 'mr2',
    requesterId: 'i2',
    requesteeId: 'e3',
    date: '2026-05-22',
    startTime: '09:30',
    endTime: '10:00',
    message: 'Interested in your patient acquisition strategy and roadmap.',
    status: 'pending',
    createdAt: '2026-05-16T10:05:00Z',
  },
  {
    id: 'mr3',
    requesterId: 'i3',
    requesteeId: 'e2',
    date: '2026-05-23',
    startTime: '15:00',
    endTime: '15:30',
    message: 'Could we discuss sustainable packaging opportunities in healthcare?',
    status: 'declined',
    createdAt: '2026-05-14T13:20:00Z',
  },
];

export const availabilitySlots: AvailabilitySlot[] = [...defaultAvailabilitySlots];
export const meetingRequests: MeetingRequest[] = [...defaultMeetingRequests];

function persistMeetings() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        availabilitySlots,
        meetingRequests,
      }),
    );
  } catch {
    // Ignore quota errors in demo mode
  }
}

function hydrateMeetings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;

    const parsed = JSON.parse(raw) as {
      availabilitySlots?: AvailabilitySlot[];
      meetingRequests?: MeetingRequest[];
    };

    if (parsed.availabilitySlots?.length) {
      availabilitySlots.splice(0, availabilitySlots.length, ...parsed.availabilitySlots);
    }
    if (parsed.meetingRequests?.length) {
      meetingRequests.splice(0, meetingRequests.length, ...parsed.meetingRequests);
    }
  } catch {
    // Fall back to defaults
  }
}

hydrateMeetings();

const nextSlotId = () => `slot${Date.now()}`;
const nextRequestId = () => `mr${Date.now()}`;

export const getAvailabilityForUser = (userId: string): AvailabilitySlot[] => {
  return availabilitySlots
    .filter(slot => slot.userId === userId)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
};

export const getAvailabilityForEntrepreneur = (entrepreneurId: string): AvailabilitySlot[] => {
  return availabilitySlots
    .filter(slot => slot.userId === entrepreneurId && slot.isAvailable)
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
};

export const createAvailabilitySlot = (
  userId: string,
  date: string,
  startTime: string,
  endTime: string,
  notes: string,
): AvailabilitySlot => {
  const newSlot: AvailabilitySlot = {
    id: nextSlotId(),
    userId,
    date,
    startTime,
    endTime,
    notes,
    isAvailable: true,
  };

  availabilitySlots.push(newSlot);
  persistMeetings();
  return newSlot;
};

export const updateAvailabilitySlot = (
  slotId: string,
  updates: Partial<AvailabilitySlot>,
): AvailabilitySlot | null => {
  const slotIndex = availabilitySlots.findIndex(slot => slot.id === slotId);
  if (slotIndex === -1) return null;

  availabilitySlots[slotIndex] = {
    ...availabilitySlots[slotIndex],
    ...updates,
  };

  persistMeetings();
  return availabilitySlots[slotIndex];
};

export const deleteAvailabilitySlot = (slotId: string): boolean => {
  const slotIndex = availabilitySlots.findIndex(slot => slot.id === slotId);
  if (slotIndex === -1) return false;

  availabilitySlots.splice(slotIndex, 1);
  persistMeetings();
  return true;
};

export const getMeetingRequestsForEntrepreneur = (entrepreneurId: string): MeetingRequest[] => {
  return meetingRequests
    .filter(request => request.requesteeId === entrepreneurId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getIncomingPendingMeetingRequests = (userId: string): MeetingRequest[] => {
  return meetingRequests
    .filter(request => request.requesteeId === userId && request.status === 'pending')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const getSentMeetingRequestsForInvestor = (investorId: string): MeetingRequest[] => {
  return meetingRequests
    .filter(request => request.requesterId === investorId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

/** @deprecated Use getMeetingRequestsForEntrepreneur */
export const getPendingMeetingRequestsForEntrepreneur = getMeetingRequestsForEntrepreneur;

export const updateMeetingRequestStatus = (
  requestId: string,
  status: MeetingStatus,
): MeetingRequest | null => {
  const index = meetingRequests.findIndex(request => request.id === requestId);
  if (index === -1) return null;

  meetingRequests[index] = {
    ...meetingRequests[index],
    status,
  };

  persistMeetings();
  return meetingRequests[index];
};

export const createMeetingRequest = (
  requesterId: string,
  requesteeId: string,
  date: string,
  startTime: string,
  endTime: string,
  message: string,
): MeetingRequest => {
  const newRequest: MeetingRequest = {
    id: nextRequestId(),
    requesterId,
    requesteeId,
    date,
    startTime,
    endTime,
    message,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  meetingRequests.push(newRequest);
  persistMeetings();
  return newRequest;
};

export const getConfirmedMeetingsForUser = (userId: string): MeetingEvent[] => {
  return meetingRequests
    .filter(
      request =>
        request.status === 'accepted' &&
        (request.requesterId === userId || request.requesteeId === userId),
    )
    .map(request => {
      const partnerId = request.requesterId === userId ? request.requesteeId : request.requesterId;
      const partner = entrepreneurs.concat(investors).find(person => person.id === partnerId);

      return {
        id: request.id,
        date: request.date,
        startTime: request.startTime,
        endTime: request.endTime,
        title: partner ? `Meeting with ${partner.name}` : 'Confirmed Meeting',
      };
    })
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));
};

export type CalendarEventType = 'meeting' | 'availability' | 'pending';

export interface CalendarEventMarker {
  date: string;
  title: string;
  type: CalendarEventType;
}

export const getCalendarEventsForUser = (userId: string): CalendarEventMarker[] => {
  const confirmedEvents = meetingRequests
    .filter(
      request =>
        request.status === 'accepted' &&
        (request.requesterId === userId || request.requesteeId === userId),
    )
    .map(event => ({
      date: event.date,
      title: 'Confirmed meeting',
      type: 'meeting' as const,
    }));

  const pendingEvents = meetingRequests
    .filter(
      request =>
        request.status === 'pending' &&
        (request.requesterId === userId || request.requesteeId === userId),
    )
    .map(event => ({
      date: event.date,
      title: 'Pending request',
      type: 'pending' as const,
    }));

  const availableDays = availabilitySlots
    .filter(slot => slot.userId === userId && slot.isAvailable)
    .map(slot => ({
      date: slot.date,
      title: 'Availability',
      type: 'availability' as const,
    }));

  return [...confirmedEvents, ...pendingEvents, ...availableDays];
};
