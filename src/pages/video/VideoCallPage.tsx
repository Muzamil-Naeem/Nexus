import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/layout/PageHeader';
import { VideoCallRoom } from '../../components/video/VideoCallRoom';
import { Button } from '../../components/ui/Button';
import { findUserById } from '../../data/users';

export const VideoCallPage: React.FC = () => {
  const { userId } = useParams<{ userId?: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const partner = userId ? findUserById(userId) : null;
  const partnerName = partner?.name ?? 'Meeting participant';
  const backPath = userId ? `/chat/${userId}` : '/messages';

  return (
    <div className="page-content">
      <PageHeader
        title="Video call"
        description="Secure WebRTC session with camera, microphone, and screen share controls."
        action={
          <Button variant="outline" leftIcon={<ArrowLeft size={18} />} onClick={() => navigate(backPath)}>
            Back
          </Button>
        }
      />

      {!userId && (
        <p className="text-body-sm text-slate-600">
          Open a chat and tap the video icon to call a specific contact, or start a demo session below.
        </p>
      )}

      <VideoCallRoom
        partnerName={partnerName}
        partnerAvatar={partner?.avatarUrl}
        partnerOnline={partner?.isOnline}
      />

      <div className="text-center">
        <Link to={backPath} className="text-sm font-medium text-primary-600 hover:text-primary-700">
          Return to messages
        </Link>
      </div>
    </div>
  );
};
