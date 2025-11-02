import { useEffect, useRef, useState } from 'react';
import SimpleAvatar from './SimpleAvatar';

interface AvatarCanvasProps {
  isSpeaking: boolean;
  isListening: boolean;
  isThinking: boolean;
  textToSpeak?: string;
  onSpeakingComplete?: () => void;
}

export default function AvatarCanvas({
  isSpeaking,
  isListening,
  isThinking,
  textToSpeak,
  onSpeakingComplete
}: AvatarCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const initAvatar = async () => {
      if (!containerRef.current) return;

      try {
        setIsLoading(true);

        // @ts-ignore - TalkingHead library doesn't have TypeScript definitions
        const { TalkingHead } = await import('@met4citizen/talkinghead');

        if (!mounted) return;

        console.log('TalkingHead module loaded successfully');

        const head = new TalkingHead(containerRef.current, {
          ttsEndpoint: '', // Empty to use browser's speech synthesis
          cameraView: 'upper',
          cameraDistance: 0.5,
          cameraY: 0.3,
          cameraX: 0,
          lightAmbientColor: '#ffffff',
          lightAmbientIntensity: 1.5,
          lightDirectColor: '#ffffff',
          lightDirectIntensity: 1.0,
          lightSpotColor: '#ffffff',
          lightSpotIntensity: 0.5,
          avatarMood: 'neutral'
        });

        console.log('TalkingHead instance created');
        headRef.current = head;

        await head.showAvatar({
          url: 'https://models.readyplayer.me/64bfa15f0e72c63d7c3934a6.glb',
          body: 'F',
          avatarMood: 'neutral',
          ttsLang: 'en-US',
          lipsyncLang: null // Disable lipsync to avoid module loading errors
        }, (progress: number) => {
          console.log('Avatar loading progress:', Math.round(progress * 100) + '%');
        });

        console.log('Avatar loaded successfully');

        if (mounted) {
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error initializing TalkingHead:', error);
        console.error('Error details:', {
          message: error instanceof Error ? error.message : 'Unknown error',
          stack: error instanceof Error ? error.stack : undefined,
          error
        });

        if (mounted) {
          setLoadError('The 3D avatar library requires additional setup. Using a simplified visualization instead.');
          setIsLoading(false);
        }
      }
    };

    initAvatar();

    return () => {
      mounted = false;
      if (headRef.current) {
        try {
          headRef.current.dispose();
        } catch (error) {
          console.error('Error disposing avatar:', error);
        }
      }
    };
  }, []);

  useEffect(() => {
    if (!headRef.current || !textToSpeak || !isSpeaking) return;

    const speak = async () => {
      try {
        console.log('Starting speech with text:', textToSpeak);
        
        // Use the speakText method without lipsync to avoid module errors
        await headRef.current.speakText(textToSpeak);
        
        console.log('Speech completed');
        onSpeakingComplete?.();
      } catch (error) {
        console.error('Error speaking:', error);
        onSpeakingComplete?.();
      }
    };

    speak();
  }, [textToSpeak, isSpeaking, onSpeakingComplete]);

  useEffect(() => {
    if (!headRef.current) return;

    if (isListening) {
      headRef.current.setMood('happy');
    } else if (isThinking) {
      headRef.current.setMood('neutral');
    } else {
      headRef.current.setMood('neutral');
    }
  }, [isListening, isThinking]);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-background via-card to-background">
      <div
        ref={containerRef}
        className="w-full h-full"
        data-testid="canvas-avatar"
      />

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted-foreground">Loading avatar...</p>
          </div>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0">
          <SimpleAvatar
            isSpeaking={isSpeaking}
            isListening={isListening}
            isThinking={isThinking}
            textToSpeak={textToSpeak}
            onSpeakingComplete={onSpeakingComplete}
          />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 max-w-md">
            <div className="glass-strong rounded-lg p-3 text-sm text-center text-muted-foreground">
              Using simplified avatar (3D model unavailable)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}