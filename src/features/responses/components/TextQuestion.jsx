import { Textarea } from '@/components/ui';

export default function TextQuestion({ question, value, onChange }) {
  return (
    <Textarea
      placeholder="Type your answer here..."
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      rows={3}
    />
  );
}
