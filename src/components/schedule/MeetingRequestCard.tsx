import React from 'react';
import { Check, X, ArrowRight } from 'lucide-react';
import { MeetingRequest } from '../../types';
import { Card, CardBody, CardFooter } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { findUserById } from '../../data/users';

interface MeetingRequestCardProps {
  request: MeetingRequest;
  currentUserId: string;
  onAction: (requestId: string, status: 'accepted' | 'declined') => void;
}

export const MeetingRequestCard: React.FC<MeetingRequestCardProps> = ({
  request,
  currentUserId,
  onAction,
}) => {
  const isRequester = request.requesterId === currentUserId;
  const partner = findUserById(isRequester ? request.requesteeId : request.requesterId);

  if (!partner) return null;

  const statusLabel = request.status === 'accepted'
    ? 'Confirmed'
    : request.status === 'declined'
      ? 'Declined'
      : 'Pending';

  return (
    <Card className="transition-all duration-300">
      <CardBody>
        <div className="flex items-center gap-4">
          <Avatar
            src={partner.avatarUrl}
            alt={partner.name}
            size="sm"
            status={partner.isOnline ? 'online' : 'offline'}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold text-gray-900">{partner.name}</h3>
              <Badge variant={
                request.status === 'accepted' ? 'success' :
                request.status === 'declined' ? 'error' :
                'warning'
              }>{statusLabel}</Badge>
            </div>
            <p className="text-sm text-gray-500">{request.date} • {request.startTime} - {request.endTime}</p>
            <p className="text-sm text-gray-600 mt-2">{request.message}</p>
          </div>
        </div>
      </CardBody>
      {request.status === 'pending' && !isRequester && (
        <CardFooter className="border-t border-gray-100 bg-gray-50">
          <div className="flex items-center justify-end gap-2">
            <Button variant="outline" size="sm" leftIcon={<X size={16} />} onClick={() => onAction(request.id, 'declined')}>
              Decline
            </Button>
            <Button variant="success" size="sm" leftIcon={<Check size={16} />} onClick={() => onAction(request.id, 'accepted')}>
              Accept
            </Button>
          </div>
        </CardFooter>
      )}
      {request.status === 'pending' && isRequester && (
        <CardFooter className="border-t border-gray-100 bg-gray-50">
          <div className="flex items-center justify-between gap-2">
            <div className="text-sm text-gray-500">Waiting for response</div>
            <Button variant="ghost" size="sm" leftIcon={<ArrowRight size={16} />}>
              Stay ready
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};
