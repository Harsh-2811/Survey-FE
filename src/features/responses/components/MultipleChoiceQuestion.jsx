export default function MultipleChoiceQuestion({ question, value, onChange }) {
  const selected = Array.isArray(value) ? value : [];
  const choices = question.choices || [];

  function toggle(choiceId) {
    const next = selected.includes(choiceId)
      ? selected.filter((v) => v !== choiceId)
      : [...selected, choiceId];
    onChange(next);
  }

  return (
    <div className="space-y-2">
      {choices.map((choice) => (
        <label
          key={choice.id}
          className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer hover:border-primary-300 hover:bg-primary-50/50 transition-colors has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50"
        >
          <input
            type="checkbox"
            value={choice.id}
            checked={selected.includes(choice.id)}
            onChange={() => toggle(choice.id)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-slate-700">{choice.text}</span>
        </label>
      ))}
    </div>
  );
}
