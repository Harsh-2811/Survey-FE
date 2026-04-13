import { Play, Square } from 'lucide-react';
import { Button } from '@/components/ui';
import { SURVEY_STATUS, SURVEY_STATUS_TRANSITIONS } from '@/utils/constants';

const transitionConfig = {
  [SURVEY_STATUS.ACTIVE]: {
    label: 'Activate',
    icon: Play,
    variant: 'success',
    confirm: 'Activate this survey? It will become publicly accessible.',
  },
  [SURVEY_STATUS.CLOSED]: {
    label: 'Close',
    icon: Square,
    variant: 'danger',
    confirm: 'Close this survey? No more responses will be accepted.',
  },
};

export default function StatusTransitionButton({ currentStatus, onTransition, loading }) {
  const nextStatuses = SURVEY_STATUS_TRANSITIONS[currentStatus] || [];

  if (nextStatuses.length === 0) return null;

  return (
    <div className="flex gap-2">
      {nextStatuses.map((nextStatus) => {
        const config = transitionConfig[nextStatus];
        if (!config) return null;
        const Icon = config.icon;

        return (
          <Button
            key={nextStatus}
            variant={config.variant}
            size="sm"
            loading={loading}
            onClick={() => {
              if (window.confirm(config.confirm)) {
                onTransition(nextStatus);
              }
            }}
          >
            <Icon className="h-4 w-4" />
            {config.label}
          </Button>
        );
      })}
    </div>
  );
}
