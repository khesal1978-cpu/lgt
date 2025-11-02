import { Card } from '@/components/ui/card';

interface SubtitleOverlayProps {
  text: string;
  isVisible: boolean;
}

export default function SubtitleOverlay({ text, isVisible }: SubtitleOverlayProps) {
  if (!isVisible || !text) return null;

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <Card className="glass-strong p-4 border-card-border">
        <p className="text-lg font-medium text-center leading-relaxed" data-testid="text-subtitle">
          {text}
        </p>
      </Card>
    </div>
  );
}
