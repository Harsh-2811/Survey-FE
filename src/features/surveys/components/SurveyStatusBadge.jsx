import { Badge } from '@/components/ui';
import { SURVEY_STATUS, SURVEY_STATUS_LABELS } from '@/utils/constants';

const statusColorMap = {
  [SURVEY_STATUS.DRAFT]: 'gray',
  [SURVEY_STATUS.ACTIVE]: 'green',
  [SURVEY_STATUS.CLOSED]: 'red',
};

export default function SurveyStatusBadge({ status }) {
  return (
    <Badge color={statusColorMap[status] || 'gray'}>
      {SURVEY_STATUS_LABELS[status] || status}
    </Badge>
  );
}
