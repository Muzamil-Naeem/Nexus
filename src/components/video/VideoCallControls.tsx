import React from 'react';
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  PhoneOff,
  Phone,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { CallStatus } from '../../hooks/useWebRTC';

interface VideoCallControlsProps {
  callStatus: CallStatus;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  isScreenSharing: boolean;
  onStartCall: () => void;
  onEndCall: () => void;
  onToggleVideo: () => void;
  onToggleAudio: () => void;
  onToggleScreenShare: () => void;
}

export const VideoCallControls: React.FC<VideoCallControlsProps> = ({
  callStatus,
  isVideoEnabled,
  isAudioEnabled,
  isScreenSharing,
  onStartCall,
  onEndCall,
  onToggleVideo,
  onToggleAudio,
  onToggleScreenShare,
}) => {
  const isActive = callStatus === 'active' || callStatus === 'connecting';

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {!isActive ? (
        <Button
          size="lg"
          leftIcon={<Phone size={20} />}
          onClick={onStartCall}
          disabled={callStatus === 'connecting'}
          isLoading={callStatus === 'connecting'}
        >
          Start call
        </Button>
      ) : (
        <>
          <Button
            variant={isAudioEnabled ? 'outline' : 'error'}
            size="lg"
            className="rounded-full !px-4"
            onClick={onToggleAudio}
            aria-label={isAudioEnabled ? 'Mute microphone' : 'Unmute microphone'}
          >
            {isAudioEnabled ? <Mic size={20} /> : <MicOff size={20} />}
          </Button>

          <Button
            variant={isVideoEnabled ? 'outline' : 'error'}
            size="lg"
            className="rounded-full !px-4"
            onClick={onToggleVideo}
            aria-label={isVideoEnabled ? 'Turn off camera' : 'Turn on camera'}
          >
            {isVideoEnabled ? <Video size={20} /> : <VideoOff size={20} />}
          </Button>

          <Button
            variant={isScreenSharing ? 'secondary' : 'outline'}
            size="lg"
            className="rounded-full !px-4"
            onClick={onToggleScreenShare}
            aria-label="Toggle screen share"
          >
            <MonitorUp size={20} />
          </Button>

          <Button
            variant="error"
            size="lg"
            leftIcon={<PhoneOff size={20} />}
            onClick={onEndCall}
          >
            End call
          </Button>
        </>
      )}
    </div>
  );
};
