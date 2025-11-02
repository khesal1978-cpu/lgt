import { Badge } from '@/components/ui/badge';
import { Circle } from 'lucide-react';

type Status = 'idle' | 'listening' | 'thinking' | 'speaking';

interface StatusIndicatorProps {
  status: Status;
}

const statusConfig = {
  idle: {
    label: 'Ready',
    color: 'text-muted-foreground',
    bgColor: 'bg-muted',
  },
  listening: {
    label: 'Listening',
    color: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  thinking: {
    label: 'Processing',
    color: 'text-chart-4',
    bgColor: 'bg-chart-4/10',
  },
  speaking: {
    label: 'Speaking',
    color: 'text-chart-3',
    bgColor: 'bg-chart-3/10',
  },
};

export default function StatusIndicator({ status }: StatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <Badge
      variant="outline"
      className={`gap-2 ${config.bgColor} border-0`}
      data-testid="badge-status"
    >
      <Circle className={`w-2 h-2 fill-current ${config.color} ${status !== 'idle' ? 'animate-pulse' : ''}`} />
      <span className={config.color}>{config.label}</span>
    </Badge>
  );
}
