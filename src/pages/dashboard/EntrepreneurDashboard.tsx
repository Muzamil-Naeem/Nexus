import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, Bell, Calendar, TrendingUp, AlertCircle, PlusCircle } from 'lucide-react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Button } from '../../components/ui/Button';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { CollaborationRequestCard } from '../../components/collaboration/CollaborationRequestCard';
import { InvestorCard } from '../../components/investor/InvestorCard';
import { useAuth } from '../../context/AuthContext';
import { CollaborationRequest } from '../../types';
import { getRequestsForEntrepreneur } from '../../data/collaborationRequests';
import { useMeetings } from '../../context/MeetingsContext';
import { ConfirmedMeetingsPanel } from '../../components/schedule/ConfirmedMeetingsPanel';
import { MeetingRequestCard } from '../../components/schedule/MeetingRequestCard';
import { investors } from '../../data/users';
import { useWallet } from '../../context/WalletContext';
import { WalletBalanceCard } from '../../components/payment/WalletBalanceCard';
import { RoleBadge } from '../../components/dashboard/RoleBadge';
import { QuickLinksGrid } from '../../components/dashboard/QuickLinksGrid';

export const EntrepreneurDashboard: React.FC = () => {
  const { user } = useAuth();
  const {
    confirmedMeetings,
    pendingIncoming,
    respondToMeetingRequest,
  } = useMeetings();
  const { balance } = useWallet();
  const [collaborationRequests, setCollaborationRequests] = useState<CollaborationRequest[]>([]);
  const recommendedInvestors = investors.slice(0, 3);
  
  useEffect(() => {
    if (user) {
      // Load collaboration requests
      const requests = getRequestsForEntrepreneur(user.id);
      setCollaborationRequests(requests);
    }
  }, [user]);
  
  const handleRequestStatusUpdate = (requestId: string, status: 'accepted' | 'rejected') => {
    setCollaborationRequests(prevRequests => 
      prevRequests.map(req => 
        req.id === requestId ? { ...req, status } : req
      )
    );
  };
  
  if (!user) return null;

  const pendingRequests = collaborationRequests.filter(req => req.status === 'pending');

  return (
    <div className="page-content-lg">
      <PageHeader
        title={`Welcome, ${user.name}`}
        description="Here's what's happening with your startup today"
        size="large"
        action={
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <RoleBadge />
            <Link to="/investors">
              <Button leftIcon={<PlusCircle size={20} />} size="lg">
                Find Investors
              </Button>
            </Link>
          </div>
        }
      />

      <WalletBalanceCard balance={balance} compact />

      <QuickLinksGrid />
      
      {/* Summary cards */}
      <div className="grid-responsive-4">
        <Card className="bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200 hover:shadow-hover">
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-primary-200 rounded-lg">
                <Bell size={20} className="text-primary-700" />
              </div>
              <span className="text-2xl font-bold text-primary-900">{pendingRequests.length}</span>
            </div>
            <p className="text-sm font-medium text-primary-700">Pending Requests</p>
          </CardBody>
        </Card>
        
        <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100 border-secondary-200 hover:shadow-hover">
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-secondary-200 rounded-lg">
                <Users size={20} className="text-secondary-700" />
              </div>
              <span className="text-2xl font-bold text-secondary-900">
                {collaborationRequests.filter(req => req.status === 'accepted').length}
              </span>
            </div>
            <p className="text-sm font-medium text-secondary-700">Total Connections</p>
          </CardBody>
        </Card>
        
        <Card className="bg-gradient-to-br from-accent-50 to-accent-100 border-accent-200 hover:shadow-hover">
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-accent-200 rounded-lg">
                <Calendar size={20} className="text-accent-700" />
              </div>
              <span className="text-2xl font-bold text-accent-900">{confirmedMeetings.length}</span>
            </div>
            <p className="text-sm font-medium text-accent-700">Upcoming Meetings</p>
          </CardBody>
        </Card>
        
        <Card className="bg-gradient-to-br from-success-50 to-success-100 border-success-200 hover:shadow-hover">
          <CardBody className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-success-200 rounded-lg">
                <TrendingUp size={20} className="text-success-700" />
              </div>
              <span className="text-2xl font-bold text-success-900">24</span>
            </div>
            <p className="text-sm font-medium text-success-700">Profile Views</p>
          </CardBody>
        </Card>
      </div>

      <ConfirmedMeetingsPanel meetings={confirmedMeetings} />

      {pendingIncoming.length > 0 && (
        <Card>
          <CardHeader className="border-gray-100 bg-gradient-to-r from-slate-50 to-transparent flex justify-between items-center">
            <h2 className="text-lg font-semibold text-slate-900">Meeting requests</h2>
            <Badge variant="warning">{pendingIncoming.length} pending</Badge>
          </CardHeader>
          <CardBody className="space-y-4">
            {pendingIncoming.slice(0, 2).map(request => (
              <MeetingRequestCard
                key={request.id}
                request={request}
                currentUserId={user.id}
                onAction={respondToMeetingRequest}
              />
            ))}
            <Link to="/schedule" className="text-sm font-medium text-primary-600 hover:text-primary-700">
              View all on Schedule →
            </Link>
          </CardBody>
        </Card>
      )}
      
      <div className="grid-detail-3 gap-8">
        <div className="detail-main">
          <Card>
            <CardHeader className="border-gray-100 bg-gradient-to-r from-slate-50 to-transparent flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">Collaboration Requests</h2>
              <Badge variant="primary" size="md">{pendingRequests.length} pending</Badge>
            </CardHeader>
            
            <CardBody>
              {collaborationRequests.length > 0 ? (
                <div className="space-y-4">
                  {collaborationRequests.map(request => (
                    <CollaborationRequestCard
                      key={request.id}
                      request={request}
                      onStatusUpdate={handleRequestStatusUpdate}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gray-100 mb-4">
                    <AlertCircle size={24} className="text-gray-500" />
                  </div>
                  <p className="text-gray-700 font-medium">No collaboration requests yet</p>
                  <p className="text-sm text-gray-500 mt-2 max-w-xs">When investors are interested in your startup, their requests will appear here</p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
        
        <div className="detail-aside">
          <Card>
            <CardHeader className="border-gray-100 bg-gradient-to-r from-slate-50 to-transparent flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">Recommended Investors</h2>
              <Link to="/investors" className="text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                View all →
              </Link>
            </CardHeader>
            
            <CardBody className="space-y-4">
              {recommendedInvestors.length > 0 ? (
                recommendedInvestors.map(investor => (
                  <InvestorCard
                    key={investor.id}
                    investor={investor}
                    showActions={false}
                  />
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-gray-500">No recommended investors at this time</p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};