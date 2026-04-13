import { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { Button, Input, Select, Textarea } from '@/components/ui';
import { QUESTION_TYPES, QUESTION_TYPE_LABELS } from '@/utils/constants';
import { validateQuestionForm } from '@/utils/validators';

const typeOptions = Object.entries(QUESTION_TYPE_LABELS).map(([value, label]) => ({
  value,
  label,
}));

const EMPTY_FORM = {
  text: '',
  question_type: '',
  options: ['', ''],
  is_required: true,
};

export default function QuestionBuilder({ initialData, onSubmit, loading, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      const existingOptions = initialData.choices?.length
        ? initialData.choices.map((c) => c.text)
        : initialData.options?.length
          ? initialData.options
          : ['', ''];
      setForm({
        text: initialData.text || '',
        question_type: initialData.question_type || '',
        options: existingOptions,
        is_required: initialData.is_required ?? true,
      });
    }
  }, [initialData]);

  const needsOptions = [QUESTION_TYPES.SINGLE_CHOICE, QUESTION_TYPES.MULTIPLE_CHOICE].includes(
    form.question_type,
  );

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function handleOptionChange(index, value) {
    const updated = [...form.options];
    updated[index] = value;
    setForm((prev) => ({ ...prev, options: updated }));
    if (errors.options) setErrors((prev) => ({ ...prev, options: null }));
  }

  function addOption() {
    setForm((prev) => ({ ...prev, options: [...prev.options, ''] }));
  }

  function removeOption(index) {
    if (form.options.length <= 2) return;
    setForm((prev) => ({
      ...prev,
      options: prev.options.filter((_, i) => i !== index),
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = { ...form };
    if (!needsOptions) {
      delete payload.options;
    } else {
      payload.options = payload.options.filter((o) => o.trim());
    }

    const validation = validateQuestionForm(payload);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSubmit(payload);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Textarea
        label="Question Text"
        name="text"
        placeholder="What would you like to ask?"
        value={form.text}
        onChange={handleChange}
        error={errors.text}
        rows={2}
        required
      />

      <Select
        label="Question Type"
        name="question_type"
        value={form.question_type}
        onChange={handleChange}
        options={typeOptions}
        placeholder="Select a type"
        error={errors.question_type}
        required
      />

      {needsOptions && (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Options</label>
          {form.options.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <Input
                placeholder={`Option ${i + 1}`}
                value={opt}
                onChange={(e) => handleOptionChange(i, e.target.value)}
                className="flex-1"
              />
              {form.options.length > 2 && (
                <button
                  type="button"
                  onClick={() => removeOption(i)}
                  className="p-2 text-slate-400 hover:text-danger-500 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
          {errors.options && <p className="text-sm text-danger-500">{errors.options}</p>}
          <Button type="button" variant="ghost" size="sm" onClick={addOption}>
            <Plus className="h-4 w-4" />
            Add Option
          </Button>
        </div>
      )}

      <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          name="is_required"
          checked={form.is_required}
          onChange={handleChange}
          className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
        />
        Required question
      </label>

      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {initialData ? 'Update Question' : 'Add Question'}
        </Button>
      </div>
    </form>
  );
}
