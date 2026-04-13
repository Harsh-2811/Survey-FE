import { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { validateRegisterForm } from '@/utils/validators';

export default function RegisterForm({ onSubmit, loading, error }) {
  const [form, setForm] = useState({
    email: '',
    password: '',
    password_confirm: '',
    org_name: '',
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validation = validateRegisterForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 rounded-lg bg-danger-50 border border-red-200 text-sm text-red-700">
          {error}
        </div>
      )}
      <Input
        label="Organization Name"
        name="org_name"
        placeholder="Acme Inc."
        value={form.org_name}
        onChange={handleChange}
        error={errors.org_name}
      />
      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="you@company.com"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
        autoComplete="email"
      />
      <Input
        label="Password"
        name="password"
        type="password"
        placeholder="••••••••"
        value={form.password}
        onChange={handleChange}
        error={errors.password}
        autoComplete="new-password"
      />
      <Input
        label="Confirm Password"
        name="password_confirm"
        type="password"
        placeholder="••••••••"
        value={form.password_confirm}
        onChange={handleChange}
        error={errors.password_confirm}
        autoComplete="new-password"
      />
      <Button type="submit" loading={loading} className="w-full">
        Create Account
      </Button>
    </form>
  );
}
