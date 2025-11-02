import { useState } from 'react';
import QuestionInput from '../QuestionInput';

export default function QuestionInputExample() {
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (question: string) => {
    console.log('Question submitted:', question);
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    console.log('Voice toggle:', !isListening);
  };

  return (
    <div className="w-full max-w-2xl p-6 bg-background">
      <QuestionInput
        onSubmit={handleSubmit}
        onVoiceToggle={handleVoiceToggle}
        isListening={isListening}
        isLoading={isLoading}
      />
    </div>
  );
}
