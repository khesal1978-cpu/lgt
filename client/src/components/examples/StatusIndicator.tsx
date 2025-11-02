import { useState } from 'react';
import StatusIndicator from '../StatusIndicator';
import { Button } from '@/components/ui/button';

export default function StatusIndicatorExample() {
  const statuses = ['idle', 'listening', 'thinking', 'speaking'] as const;
  const [statusIndex, setStatusIndex] = useState(0);

  const cycleStatus = () => {
    setStatusIndex((prev) => (prev + 1) % statuses.length);
  };

  return (
    <div className="w-full p-6 bg-background flex flex-col items-center gap-4">
      <StatusIndicator status={statuses[statusIndex]} />
      <Button onClick={cycleStatus} data-testid="button-cycle-status">
        Next Status
      </Button>
    </div>
  );
}
