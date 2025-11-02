import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Mic, Send } from 'lucide-react';

interface QuestionInputProps {
  onSubmit: (question: string) => void;
  onVoiceToggle?: () => void;
  isListening?: boolean;
  isLoading?: boolean;
  placeholder?: string;
}

export default function QuestionInput({
  onSubmit,
  onVoiceToggle,
  isListening = false,
  isLoading = false,
  placeholder = "Ask me anything about Math, Science, History...",
}: QuestionInputProps) {
  const [question, setQuestion] = useState('');

  const handleSubmit = () => {
    if (question.trim() && !isLoading) {
      onSubmit(question.trim());
      setQuestion('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="glass-strong border border-card-border rounded-xl p-4" data-testid="container-question-input">
      <Textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="min-h-20 resize-none border-0 bg-transparent focus-visible:ring-0 text-base"
        disabled={isLoading}
        data-testid="input-question"
      />
      <div className="flex justify-end gap-2 mt-2">
        {onVoiceToggle && (
          <Button
            size="icon"
            variant={isListening ? "default" : "outline"}
            onClick={onVoiceToggle}
            disabled={isLoading}
            data-testid="button-voice-toggle"
          >
            <Mic className="w-4 h-4" />
          </Button>
        )}
        <Button
          onClick={handleSubmit}
          disabled={!question.trim() || isLoading}
          className="min-w-24"
          data-testid="button-submit"
        >
          <Send className="w-4 h-4 mr-2" />
          Ask
        </Button>
      </div>
    </div>
  );
}
