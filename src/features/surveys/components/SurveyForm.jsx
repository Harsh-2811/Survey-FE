import { useState, useEffect } from 'react';
import { Button, Input, Textarea } from '@/components/ui';
import { validateSurveyForm } from '@/utils/validators';

export default function SurveyForm({ initialData, onSubmit, loading, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    allow_multiple_submissions: true,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({
        title: initialData.title || '',
        description: initialData.description || '',
        allow_multiple_submissions: initialData.allow_multiple_submissions ?? true,
      });
    }
  }, [initialData]);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validation = validateSurveyForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Survey Title"
        name="title"
        placeholder="Customer Satisfaction Survey"
        value={form.title}
        onChange={handleChange}
        error={errors.title}
        required
      />
      <Textarea
        label="Description (optional)"
        name="description"
        placeholder="Brief description of your survey..."
        value={form.description}
        onChange={handleChange}
        rows={3}
      />
      <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          name="allow_multiple_submissions"
          checked={form.allow_multiple_submissions}
          onChange={handleChange}
          className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
        />
        Allow multiple submissions from the same respondent
      </label>
      <div className="flex justify-end gap-3 pt-2">
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
        <Button type="submit" loading={loading}>
          {initialData ? 'Update Survey' : 'Create Survey'}
        </Button>
      </div>
    </form>
  );
}
