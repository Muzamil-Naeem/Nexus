import React from 'react';
import { CheckCircle2, XCircle, Pencil, Trash2 } from 'lucide-react';
import { AvailabilitySlot } from '../../types';
import { Card, CardBody, CardFooter } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

interface AvailabilitySlotCardProps {
  slot: AvailabilitySlot;
  onToggleAvailability: (slotId: string) => void;
  onEdit: (slotId: string) => void;
  onDelete?: (slotId: string) => void;
}

export const AvailabilitySlotCard: React.FC<AvailabilitySlotCardProps> = ({
  slot,
  onToggleAvailability,
  onEdit,
  onDelete,
}) => {
  return (
    <Card className="transition-all duration-300">
      <CardBody>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">{slot.startTime} - {slot.endTime}</h3>
            <p className="text-sm text-gray-500">{slot.notes}</p>
            <p className="text-xs text-gray-400 mt-1">{slot.date}</p>
          </div>
          <Badge variant={slot.isAvailable ? 'success' : 'warning'}>
            {slot.isAvailable ? 'Available' : 'Unavailable'}
          </Badge>
        </div>
      </CardBody>
      <CardFooter className="border-t border-gray-100 bg-gray-50">
        <div className="flex items-center justify-between gap-3">
          <Button
            variant={slot.isAvailable ? 'outline' : 'success'}
            size="sm"
            leftIcon={slot.isAvailable ? <XCircle size={16} /> : <CheckCircle2 size={16} />}
            onClick={() => onToggleAvailability(slot.id)}
          >
            {slot.isAvailable ? 'Mark busy' : 'Mark available'}
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" leftIcon={<Pencil size={16} />} onClick={() => onEdit(slot.id)}>
              Edit
            </Button>
            {onDelete && (
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Trash2 size={16} />}
                onClick={() => onDelete(slot.id)}
                className="text-error-600 hover:text-error-700"
              >
                Delete
              </Button>
            )}
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};
