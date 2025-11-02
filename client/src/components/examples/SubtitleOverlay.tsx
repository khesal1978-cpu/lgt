import { useState } from 'react';
import SubtitleOverlay from '../SubtitleOverlay';
import { Button } from '@/components/ui/button';

export default function SubtitleOverlayExample() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-background via-card to-background flex items-center justify-center">
      <Button
        onClick={() => setIsVisible(!isVisible)}
        data-testid="button-toggle-subtitle"
      >
        {isVisible ? "Hide Subtitle" : "Show Subtitle"}
      </Button>
      
      <SubtitleOverlay
        text="Photosynthesis is the process by which plants convert sunlight into energy."
        isVisible={isVisible}
      />
    </div>
  );
}
