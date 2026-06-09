import React, { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

interface AccountFormProps {
  onAdd: (email: string, resetTime: string) => void;
}

/**
 * AccountForm Component.
 * Allows users to add a ChatGPT account to track.
 * Safely handles timezone conversions for datetime-local.
 */
export const AccountForm: React.FC<AccountFormProps> = ({ onAdd }) => {
  const getDefaultDateTime = () => {
    const date = new Date();
    date.setHours(date.getHours() + 3, 0, 0, 0); // Clear min/sec/ms
    // datetime-local expects local time format YYYY-MM-DDTHH:mm
    const tzOffset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - tzOffset).toISOString().slice(0, 16);
  };

  const [email, setEmail] = useState('');
  const [resetTime, setResetTime] = useState(getDefaultDateTime());
  const [errors, setErrors] = useState<{ email?: string; resetTime?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; resetTime?: string } = {};

    if (!email.trim()) {
      newErrors.email = 'Vui lòng nhập email tài khoản';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (!resetTime) {
      newErrors.resetTime = 'Vui lòng chọn thời gian hồi phục';
    }

    let targetDate = new Date();
    if (resetTime) {
      // Manually parse local time to avoid timezone offset parsing bugs across browsers
      const [datePart, timePart] = resetTime.split('T');
      const [year, month, day] = datePart.split('-').map(Number);
      const [hours, minutes] = timePart.split(':').map(Number);
      targetDate = new Date(year, month - 1, day, hours, minutes, 0);

      if (targetDate.getTime() <= Date.now()) {
        newErrors.resetTime = 'Thời gian hồi phục phải ở tương lai';
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Save as standard UTC ISO String
    onAdd(email.trim(), targetDate.toISOString());

    setEmail('');
    setResetTime(getDefaultDateTime());
    setErrors({});
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/80 backdrop-blur-md border border-pink-100/60 p-6 sm:p-8 rounded-[2.2rem] shadow-[0_12px_35px_-8px_rgba(255,182,193,0.2)] max-w-3xl mx-auto w-full flex flex-col md:flex-row items-end gap-5 text-left"
    >
      <div className="flex-1 w-full">
        <Input
          label="Email tài khoản"
          placeholder="boss@meowmail.com"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          error={errors.email}
          required
        />
      </div>

      <div className="flex-1 w-full">
        <Input
          label="Thời gian hồi Usage"
          type="datetime-local"
          value={resetTime}
          onChange={(e) => {
            setResetTime(e.target.value);
            if (errors.resetTime) setErrors({ ...errors, resetTime: undefined });
          }}
          error={errors.resetTime}
          required
        />
      </div>

      <div className="w-full md:w-auto shrink-0">
        <Button
          type="submit"
          className="w-full md:w-auto font-extrabold h-[46px]"
          data-hoverable="true"
        >
          <span>Thêm Meow 🐾</span>
        </Button>
      </div>
    </form>
  );
};
