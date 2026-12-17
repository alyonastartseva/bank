import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

interface UseCameraParams {
  open: boolean;
  isMobile: boolean;
}

export const useCamera = ({ open, isMobile }: UseCameraParams) => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [cameraError, setCameraError] = useState("");
  const [cameraReady, setCameraReady] = useState(false);

  useEffect(() => {
    if (!open) return;

    let cancelled = false;

    const startCamera = async () => {
      let stream: MediaStream | null = null;

      try {
        setCameraError("");
        setCameraReady(false);

        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error("Camera unavailable");
        }

        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            frameRate: { ideal: 30, max: 30 },
          },
          audio: false,
        });

        const track = stream.getVideoTracks()[0];

        if (isMobile) {
          try {
            await track.applyConstraints({
              advanced: [
                {
                  zoom: 2,
                } as MediaTrackConstraintSet,
              ],
            });
          } catch (err) {
            console.error("Zoom error:", err);
          }
        }

        if (cancelled) {
          stream.getTracks().forEach((trackItem) => trackItem.stop());
          return;
        }

        streamRef.current = stream;

        const video = videoRef.current;

        if (!video) {
          throw new Error("Video element unavailable");
        }

        video.srcObject = stream;

        await video.play();

        if (cancelled) {
          stream.getTracks().forEach((trackItem) => trackItem.stop());
          streamRef.current = null;
          return;
        }
        setCameraReady(true);
      } catch {
        stream?.getTracks().forEach((trackItem) => trackItem.stop());
        if (streamRef.current === stream) {
          streamRef.current = null;
        }
        if (!cancelled) {
          setCameraError(t("cardScanner.cameraError"));
        }
      }
    };

    startCamera();

    const currentVideoRef = videoRef.current;

    return () => {
      cancelled = true;

      streamRef.current?.getTracks().forEach((trackItem) => trackItem.stop());
      streamRef.current = null;

      if (currentVideoRef) {
        currentVideoRef.srcObject = null;
      }

      setCameraReady(false);
    };
  }, [open, t, isMobile]);

  return { videoRef, cameraError, cameraReady };
};
