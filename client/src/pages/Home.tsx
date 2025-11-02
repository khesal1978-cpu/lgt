import { useState } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import AvatarCanvas from '@/components/AvatarCanvas';
import ChatMessage from '@/components/ChatMessage';
import QuestionInput from '@/components/QuestionInput';
import SubtitleOverlay from '@/components/SubtitleOverlay';
import StatusIndicator from '@/components/StatusIndicator';
import ThemeToggle from '@/components/ThemeToggle';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

type Status = 'idle' | 'listening' | 'thinking' | 'speaking';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [isListening, setIsListening] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState('');
  const [textToSpeak, setTextToSpeak] = useState('');

  const handleQuestionSubmit = async (question: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: question,
      timestamp,
    };

    setMessages((prev) => [...prev, userMessage]);
    setStatus('thinking');

    try {
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response from AI');
      }

      const data = await response.json();

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.answer,
        timestamp,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setStatus('speaking');
      setCurrentSubtitle(aiMessage.content);
      setTextToSpeak(aiMessage.content);
    } catch (error) {
      console.error('Error getting AI response:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again.",
        timestamp,
      };

      setMessages((prev) => [...prev, errorMessage]);
      setStatus('idle');
    }
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      setStatus('listening');
    } else {
      setStatus('idle');
    }
    console.log('Voice input toggled:', !isListening);
  };

  const handleSpeakingComplete = () => {
    setStatus('idle');
    setCurrentSubtitle('');
    setTextToSpeak('');
  };

  return (
    <div className="flex h-screen w-full bg-background">
      <div className="w-full lg:w-2/5 flex flex-col border-r border-border">
        <header className="h-16 flex items-center justify-between px-6 border-b border-border flex-shrink-0">
          <h1 className="text-xl font-semibold font-heading" data-testid="text-app-title">
            EduVerse AI Tutor
          </h1>
          <div className="flex items-center gap-2">
            <StatusIndicator status={status} />
            <ThemeToggle />
          </div>
        </header>

        <ScrollArea className="flex-1 px-6">
          <div className="py-6 space-y-4">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full py-12">
                <div className="text-center space-y-2 max-w-md">
                  <h2 className="text-2xl font-semibold font-heading text-foreground">
                    Ask me anything
                  </h2>
                  <p className="text-muted-foreground">
                    I'm your AI tutor, ready to help you learn. Ask questions about any subject, and I'll explain with a friendly avatar response.
                  </p>
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  timestamp={message.timestamp}
                />
              ))
            )}
          </div>
        </ScrollArea>

        <div className="p-6 border-t border-border flex-shrink-0">
          <QuestionInput
            onSubmit={handleQuestionSubmit}
            onVoiceToggle={handleVoiceToggle}
            isListening={isListening}
            isLoading={status === 'thinking' || status === 'speaking'}
          />
        </div>
      </div>

      <div className="hidden lg:block lg:w-3/5 relative">
        <AvatarCanvas
          isSpeaking={status === 'speaking'}
          isListening={status === 'listening'}
          isThinking={status === 'thinking'}
          textToSpeak={textToSpeak}
          onSpeakingComplete={handleSpeakingComplete}
        />
        <SubtitleOverlay text={currentSubtitle} isVisible={status === 'speaking'} />
      </div>
    </div>
  );
}
