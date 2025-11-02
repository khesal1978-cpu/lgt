import { useState } from 'react';
import AvatarCanvas from '../AvatarCanvas';
import { Button } from '@/components/ui/button';

export default function AvatarCanvasExample() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [textToSpeak, setTextToSpeak] = useState('');

  const handleSpeak = () => {
    setIsSpeaking(true);
    setTextToSpeak("Hello! I am an AI tutor powered by TalkingHead. I can help you learn anything you want.");
  };

  const handleSpeakingComplete = () => {
    setIsSpeaking(false);
    setTextToSpeak('');
  };

  return (
    <div className="w-full h-screen flex flex-col">
      <div className="flex-1">
        <AvatarCanvas 
          isSpeaking={isSpeaking} 
          isListening={isListening}
          isThinking={isThinking}
          textToSpeak={textToSpeak}
          onSpeakingComplete={handleSpeakingComplete}
        />
      </div>
      <div className="p-4 flex gap-2 justify-center bg-card">
        <Button 
          onClick={handleSpeak}
          disabled={isSpeaking}
          variant={isSpeaking ? "default" : "outline"}
          data-testid="button-toggle-speaking"
        >
          {isSpeaking ? "Speaking..." : "Make Avatar Speak"}
        </Button>
        <Button 
          onClick={() => setIsListening(!isListening)}
          variant={isListening ? "default" : "outline"}
          data-testid="button-toggle-listening"
        >
          {isListening ? "Stop Listening" : "Start Listening"}
        </Button>
        <Button 
          onClick={() => setIsThinking(!isThinking)}
          variant={isThinking ? "default" : "outline"}
          data-testid="button-toggle-thinking"
        >
          {isThinking ? "Stop Thinking" : "Start Thinking"}
        </Button>
      </div>
    </div>
  );
}
