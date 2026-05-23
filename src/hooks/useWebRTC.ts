import { useCallback, useEffect, useRef, useState } from 'react';

export type CallStatus = 'idle' | 'connecting' | 'active' | 'ended' | 'error';

interface UseWebRTCOptions {
  onCallEnd?: () => void;
}

export function useWebRTC({ onCallEnd }: UseWebRTCOptions = {}) {
  const [callStatus, setCallStatus] = useState<CallStatus>('idle');
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  const localStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const pc1Ref = useRef<RTCPeerConnection | null>(null);
  const pc2Ref = useRef<RTCPeerConnection | null>(null);
  const cameraTrackRef = useRef<MediaStreamTrack | null>(null);
  const isScreenSharingRef = useRef(false);

  const attachStream = useCallback((video: HTMLVideoElement | null, stream: MediaStream | null) => {
    if (video && stream) {
      video.srcObject = stream;
      void video.play().catch(() => undefined);
    }
  }, []);

  const cleanup = useCallback(() => {
    pc1Ref.current?.close();
    pc2Ref.current?.close();
    pc1Ref.current = null;
    pc2Ref.current = null;

    localStreamRef.current?.getTracks().forEach(track => track.stop());
    screenStreamRef.current?.getTracks().forEach(track => track.stop());
    localStreamRef.current = null;
    screenStreamRef.current = null;
    cameraTrackRef.current = null;

    if (localVideoRef.current) localVideoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;
  }, []);

  const setupLoopback = useCallback(async (stream: MediaStream) => {
    const pc1 = new RTCPeerConnection();
    const pc2 = new RTCPeerConnection();

    pc1.onicecandidate = event => {
      if (event.candidate) void pc2.addIceCandidate(event.candidate);
    };
    pc2.onicecandidate = event => {
      if (event.candidate) void pc1.addIceCandidate(event.candidate);
    };

    pc2.ontrack = event => {
      if (remoteVideoRef.current && event.streams[0]) {
        attachStream(remoteVideoRef.current, event.streams[0]);
      }
    };

    stream.getTracks().forEach(track => pc1.addTrack(track, stream));

    const offer = await pc1.createOffer();
    await pc1.setLocalDescription(offer);
    await pc2.setRemoteDescription(offer);
    const answer = await pc2.createAnswer();
    await pc2.setLocalDescription(answer);
    await pc1.setRemoteDescription(answer);

    pc1Ref.current = pc1;
    pc2Ref.current = pc2;
  }, [attachStream]);

  const startCall = useCallback(async () => {
    setErrorMessage(null);
    setCallStatus('connecting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      localStreamRef.current = stream;
      const videoTrack = stream.getVideoTracks()[0] ?? null;
      cameraTrackRef.current = videoTrack;

      attachStream(localVideoRef.current, stream);
      await setupLoopback(stream);

      setCallStatus('active');
    } catch (err) {
      cleanup();
      setCallStatus('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to access camera/microphone. Check browser permissions.',
      );
    }
  }, [attachStream, cleanup, setupLoopback]);

  const endCall = useCallback(() => {
    cleanup();
    isScreenSharingRef.current = false;
    setIsScreenSharing(false);
    setCallStatus('ended');
    onCallEnd?.();
  }, [cleanup, onCallEnd]);

  const toggleVideo = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const videoTrack = stream.getVideoTracks()[0];
    if (!videoTrack) return;
    videoTrack.enabled = !videoTrack.enabled;
    setIsVideoEnabled(videoTrack.enabled);
  }, []);

  const toggleAudio = useCallback(() => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const audioTrack = stream.getAudioTracks()[0];
    if (!audioTrack) return;
    audioTrack.enabled = !audioTrack.enabled;
    setIsAudioEnabled(audioTrack.enabled);
  }, []);

  const stopScreenShare = useCallback(async () => {
    const pc1 = pc1Ref.current;
    const sender = pc1?.getSenders().find(s => s.track?.kind === 'video');
    if (!pc1 || !sender || !isScreenSharingRef.current) return;

    screenStreamRef.current?.getTracks().forEach(track => track.stop());
    screenStreamRef.current = null;
    if (cameraTrackRef.current) {
      await sender.replaceTrack(cameraTrackRef.current);
      attachStream(localVideoRef.current, localStreamRef.current);
    }
    isScreenSharingRef.current = false;
    setIsScreenSharing(false);
  }, [attachStream]);

  const startScreenShare = useCallback(async () => {
    const pc1 = pc1Ref.current;
    const sender = pc1?.getSenders().find(s => s.track?.kind === 'video');
    if (!pc1 || !sender) return;

    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });
      screenStreamRef.current = screenStream;
      const screenTrack = screenStream.getVideoTracks()[0];
      await sender.replaceTrack(screenTrack);
      attachStream(localVideoRef.current, screenStream);
      screenTrack.onended = () => {
        void stopScreenShare();
      };
      isScreenSharingRef.current = true;
      setIsScreenSharing(true);
    } catch {
      setErrorMessage('Screen share was cancelled or is not supported.');
    }
  }, [attachStream, stopScreenShare]);

  const toggleScreenShare = useCallback(async () => {
    if (isScreenSharingRef.current) {
      await stopScreenShare();
    } else {
      await startScreenShare();
    }
  }, [startScreenShare, stopScreenShare]);

  useEffect(() => () => cleanup(), [cleanup]);

  return {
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
  };
}
