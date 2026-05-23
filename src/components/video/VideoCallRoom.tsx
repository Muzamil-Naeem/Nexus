import React from 'react';
import { useWebRTC } from '../../hooks/useWebRTC';
import { VideoCallControls } from './VideoCallControls';
import { Avatar } from '../ui/Avatar';
import { Badge } from '../ui/Badge';

interface VideoCallRoomProps {
  partnerName: string;
  partnerAvatar?: string;
  partnerOnline?: boolean;
}

export const VideoCallRoom: React.FC<VideoCallRoomProps> = ({
  partnerName,
  partnerAvatar,
  partnerOnline = true,
}) => {
  const {
    callStatus,
    isVideoEnabled,
    isAudioEnabled,
    isScreenSharing,
    errorMessage,
    localVideoRef,
    remoteVideoRef,
    startCall,
    endCall,
    toggleVideo,
    toggleAudio,
    toggleScreenShare,
  } = useWebRTC();

  const statusLabel =
    callStatus === 'active'
      ? 'Connected'
      : callStatus === 'connecting'
        ? 'Connecting…'
        : callStatus === 'ended'
          ? 'Call ended'
          : callStatus === 'error'
            ? 'Error'
            : 'Ready';

  const statusVariant =
    callStatus === 'active'
      ? 'success'
      : callStatus === 'error'
        ? 'error'
        : callStatus === 'connecting'
          ? 'warning'
          : 'gray';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar
            src={partnerAvatar}
            alt={partnerName}
            size="md"
            status={partnerOnline ? 'online' : 'offline'}
          />
          <div>
            <h2 className="text-heading-sm text-slate-900">{partnerName}</h2>
            <p className="text-body-sm text-slate-500">WebRTC video session (local loopback demo)</p>
          </div>
        </div>
        <Badge variant={statusVariant}>{statusLabel}</Badge>
      </div>

      {errorMessage && (
        <div className="rounded-lg border border-error-200 bg-error-50 px-4 py-3 text-sm text-error-700">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-700">
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            muted
            className="h-full w-full object-cover"
          />
          {callStatus !== 'active' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800/90 text-slate-300">
              <Avatar src={partnerAvatar} alt={partnerName} size="lg" />
              <p className="mt-3 text-sm">Remote participant</p>
            </div>
          )}
          <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
            {partnerName}
          </span>
        </div>

        <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-slate-700">
          <video
            ref={localVideoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover ${!isVideoEnabled ? 'hidden' : ''}`}
          />
          {(!isVideoEnabled || callStatus === 'idle' || callStatus === 'ended') && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800 text-slate-300">
              <VideoOffPlaceholder />
              <p className="mt-2 text-sm">You</p>
            </div>
          )}
          <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
            You {isScreenSharing ? '· Sharing screen' : ''}
          </span>
        </div>
      </div>

      <div className="card-base p-6">
        <VideoCallControls
          callStatus={callStatus}
          isVideoEnabled={isVideoEnabled}
          isAudioEnabled={isAudioEnabled}
          isScreenSharing={isScreenSharing}
          onStartCall={startCall}
          onEndCall={endCall}
          onToggleVideo={toggleVideo}
          onToggleAudio={toggleAudio}
          onToggleScreenShare={toggleScreenShare}
        />
        <p className="mt-4 text-center text-xs text-slate-500">
          Demo uses WebRTC loopback in your browser — no signaling server required.
        </p>
      </div>
    </div>
  );
};

const VideoOffPlaceholder = () => (
  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-700">
    <svg className="h-8 w-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    </svg>
  </div>
);
