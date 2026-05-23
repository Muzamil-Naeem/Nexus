import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageCircle,
  Calendar,
  Video,
  FileSignature,
  Wallet,
  Users,
  CircleDollarSign,
  Building2,
  Bell,
  FileText,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardBody, CardHeader } from '../ui/Card';

interface QuickLink {
  to: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

export const QuickLinksGrid: React.FC = () => {
  const { user } = useAuth();
  if (!user) return null;

  const links: QuickLink[] = [
    {
      to: user.role === 'entrepreneur' ? '/investors' : '/entrepreneurs',
      label: user.role === 'entrepreneur' ? 'Find investors' : 'Find startups',
      description: 'Discover partners',
      icon: user.role === 'entrepreneur' ? <CircleDollarSign size={22} /> : <Users size={22} />,
    },
    {
      to: '/messages',
      label: 'Messages',
      description: 'Chat with network',
      icon: <MessageCircle size={22} />,
    },
    {
      to: '/schedule',
      label: 'Schedule',
      description: 'Meetings & availability',
      icon: <Calendar size={22} />,
    },
    {
      to: '/video',
      label: 'Video call',
      description: 'WebRTC sessions',
      icon: <Video size={22} />,
    },
    {
      to: '/payments',
      label: 'Payments',
      description: 'Wallet & transfers',
      icon: <Wallet size={22} />,
    },
    {
      to: '/chamber',
      label: 'Document chamber',
      description: 'Contracts & e-sign',
      icon: <FileSignature size={22} />,
    },
    {
      to: '/notifications',
      label: 'Notifications',
      description: 'Activity feed',
      icon: <Bell size={22} />,
    },
    {
      to: user.role === 'entrepreneur' ? '/documents' : '/deals',
      label: user.role === 'entrepreneur' ? 'Documents' : 'Deals',
      description: user.role === 'entrepreneur' ? 'File storage' : 'Pipeline',
      icon: <FileText size={22} />,
    },
    {
      to: `/profile/${user.role}/${user.id}`,
      label: user.role === 'entrepreneur' ? 'My startup' : 'My portfolio',
      description: 'Your profile',
      icon: user.role === 'entrepreneur' ? <Building2 size={22} /> : <CircleDollarSign size={22} />,
    },
  ];

  return (
    <Card data-tour="quick-links">
      <CardHeader>
        <h2 className="text-heading-sm text-slate-900">All modules</h2>
        <p className="text-body-sm text-slate-500 mt-0.5">Quick access to every feature</p>
      </CardHeader>
      <CardBody>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className="group flex flex-col rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-primary-300 hover:shadow-md hover:bg-primary-50/30"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-100 text-primary-700 group-hover:bg-primary-200">
                {link.icon}
              </div>
              <span className="mt-3 text-sm font-semibold text-slate-900">{link.label}</span>
              <span className="text-xs text-slate-500 mt-0.5">{link.description}</span>
            </Link>
          ))}
        </div>
      </CardBody>
    </Card>
  );
};
