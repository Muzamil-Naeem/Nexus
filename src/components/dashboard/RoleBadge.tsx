import React from 'react';
import { Building2, CircleDollarSign } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../ui/Badge';

export const RoleBadge: React.FC = () => {
  const { user } = useAuth();
  if (!user) return null;

  const isEntrepreneur = user.role === 'entrepreneur';

  return (
    <Badge
      variant={isEntrepreneur ? 'primary' : 'secondary'}
      size="md"
      icon={isEntrepreneur ? <Building2 size={14} /> : <CircleDollarSign size={14} />}
      data-tour="role-badge"
    >
      {isEntrepreneur ? 'Entrepreneur' : 'Investor'} dashboard
    </Badge>
  );
};
