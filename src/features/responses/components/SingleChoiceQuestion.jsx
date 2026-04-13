export default function SingleChoiceQuestion({ question, value, onChange }) {
  const choices = question.choices || [];

  return (
    <div className="space-y-2">
      {choices.map((choice) => (
        <label
          key={choice.id}
          className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 cursor-pointer hover:border-primary-300 hover:bg-primary-50/50 transition-colors has-[:checked]:border-primary-500 has-[:checked]:bg-primary-50"
        >
          <input
            type="radio"
            name={`question-${question.id}`}
            value={choice.id}
            checked={value === choice.id}
            onChange={() => onChange(choice.id)}
            className="text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-slate-700">{choice.text}</span>
        </label>
      ))}
    </div>
  );
}
