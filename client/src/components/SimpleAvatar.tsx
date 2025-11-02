import { useEffect, useRef } from 'react';

interface SimpleAvatarProps {
  isSpeaking: boolean;
  isListening: boolean;
  isThinking: boolean;
  textToSpeak?: string;
  onSpeakingComplete?: () => void;
}

export default function SimpleAvatar({
  isSpeaking,
  isListening,
  isThinking,
  textToSpeak,
  onSpeakingComplete
}: SimpleAvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const phaseRef = useRef(0);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    ctx.scale(dpr, dpr);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const drawAvatar = (phase: number) => {
      ctx.clearRect(0, 0, rect.width, rect.height);

      const headRadius = 60;
      const headY = centerY - 30;

      const primaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary')
        .trim();
      const primaryForeground = getComputedStyle(document.documentElement)
        .getPropertyValue('--primary-foreground')
        .trim();
      const mutedForeground = getComputedStyle(document.documentElement)
        .getPropertyValue('--muted-foreground')
        .trim();

      ctx.fillStyle = `hsl(${primaryColor})`;
      ctx.beginPath();
      ctx.arc(centerX, headY, headRadius, 0, Math.PI * 2);
      ctx.fill();

      if (isListening) {
        ctx.strokeStyle = `hsl(${primaryColor})`;
        ctx.lineWidth = 3;
        const pulseRadius = headRadius + 10 + Math.sin(phase * 2) * 5;
        ctx.beginPath();
        ctx.arc(centerX, headY, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = `hsl(${primaryForeground})`;
      ctx.beginPath();
      ctx.arc(centerX - 20, headY - 10, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX + 20, headY - 10, 8, 0, Math.PI * 2);
      ctx.fill();

      const mouthWidth = isSpeaking ? 30 + Math.sin(phase * 8) * 8 : 30;
      const mouthHeight = isSpeaking ? 15 + Math.sin(phase * 8) * 5 : 5;
      
      ctx.beginPath();
      ctx.ellipse(centerX, headY + 25, mouthWidth, mouthHeight, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `hsl(${primaryColor})`;
      ctx.fillRect(centerX - 40, headY + headRadius, 80, 100);

      if (isSpeaking) {
        const barCount = 5;
        const barSpacing = 8;
        const startX = centerX - (barCount * barSpacing) / 2;
        const baseY = rect.height - 40;

        ctx.fillStyle = `hsl(${primaryColor} / 0.6)`;
        for (let i = 0; i < barCount; i++) {
          const barHeight = 10 + Math.sin(phase * 6 + i) * 15;
          ctx.fillRect(startX + i * barSpacing, baseY - barHeight, 4, barHeight);
        }
      }

      if (isThinking) {
        const dots = 3;
        const dotSpacing = 15;
        const startX = centerX - dotSpacing;
        const dotY = rect.height - 50;

        ctx.fillStyle = `hsl(${mutedForeground})`;
        for (let i = 0; i < dots; i++) {
          const offset = Math.sin(phase * 3 + i * 0.5) * 3;
          ctx.beginPath();
          ctx.arc(startX + i * dotSpacing, dotY + offset, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const animate = () => {
      phaseRef.current += 0.1;
      drawAvatar(phaseRef.current);
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isSpeaking, isListening, isThinking]);

  useEffect(() => {
    if (!textToSpeak || !isSpeaking) {
      if (speechRef.current) {
        window.speechSynthesis.cancel();
        speechRef.current = null;
      }
      return;
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onend = () => {
      speechRef.current = null;
      onSpeakingComplete?.();
    };

    utterance.onerror = (event) => {
      console.error('Speech synthesis error:', event);
      speechRef.current = null;
      onSpeakingComplete?.();
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);

    return () => {
      if (speechRef.current) {
        window.speechSynthesis.cancel();
        speechRef.current = null;
      }
    };
  }, [textToSpeak, isSpeaking, onSpeakingComplete]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-background via-card to-background">
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
        data-testid="canvas-avatar-simple"
      />
    </div>
  );
}
