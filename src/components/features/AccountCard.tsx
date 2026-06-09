import React from 'react';
import { Trash2, Calendar, Mail, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useCountdown } from '../../hooks/useCountdown';
import { getProgressPercent, stableHash } from '../../utils/dateCalculations';
import { formatTime } from '../../utils/formatTime';
import { RunningCatProgress } from './RunningCatProgress';

interface Account {
  id: string;
  email: string;
  resetTime: string;
  addedAt: string;
}

interface AccountCardProps {
  account: Account;
  onDelete: (id: string) => void;
}

const COMPLETION_MESSAGES = [
  "Meow! Quẩy thôi 🐾",
  "Đã nạp đầy cá 🐟",
  "Boss đã thức giấc ✨",
];

const AVATAR_PALETTE = [
  'bg-red-50 text-red-500 border-red-100',
  'bg-orange-50 text-orange-500 border-orange-100',
  'bg-amber-50 text-amber-500 border-amber-100',
  'bg-emerald-50 text-emerald-500 border-emerald-100',
  'bg-teal-50 text-teal-500 border-teal-100',
  'bg-sky-50 text-sky-500 border-sky-100',
  'bg-indigo-50 text-indigo-500 border-indigo-100',
  'bg-purple-50 text-purple-500 border-purple-100',
  'bg-fuchsia-50 text-fuchsia-500 border-fuchsia-100',
  'bg-pink-50 text-pink-500 border-pink-100',
];

/**
 * AccountCard Component.
 * Tracks countdown and recovery progress for a specific account.
 */
export const AccountCard: React.FC<AccountCardProps> = React.memo(({ account, onDelete }) => {
  const remainingSeconds = useCountdown(account.resetTime);
  const progressPercent = getProgressPercent(account.addedAt, account.resetTime);
  const isCompleted = remainingSeconds <= 0;

  // Use stableHash for better random distribution
  const hash = stableHash(account.id);
  const avatarStyle = AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
  const completionMessage = COMPLETION_MESSAGES[hash % COMPLETION_MESSAGES.length];

  const resetDate = new Date(account.resetTime);
  const formattedResetTime = resetDate.toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <Card
      className={`relative flex flex-col justify-between overflow-hidden border transition-all duration-300 ${
        isCompleted
          ? 'ring-4 ring-pink-300/40 border-pink-300/80 bg-linear-to-b from-white to-pink-50/30 shadow-[0_15px_35px_rgba(255,123,136,0.25)]'
          : 'border-pink-100/50 bg-white/90'
      }`}
    >
      <div
        className={`absolute top-0 inset-x-0 h-1.5 bg-linear-to-r ${
          isCompleted
            ? 'from-pink-400 via-rose-400 to-amber-300'
            : 'from-pink-200 via-pink-300 to-rose-200'
        }`}
      />

      <div className="flex items-start justify-between mb-4 mt-2">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-base border shadow-[0_2px_8px_rgba(0,0,0,0.02)] ${avatarStyle}`}
          >
            {account.email.charAt(0).toUpperCase()}
          </div>
          <div className="text-left max-w-[160px] sm:max-w-[180px]">
            <h4 className="font-bold text-slate-700 text-sm truncate flex items-center gap-1.5" title={account.email}>
              <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{account.email}</span>
            </h4>
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">
              ChatGPT Account
            </span>
          </div>
        </div>

        <Button
          variant="danger"
          className="p-2 rounded-xl text-rose-400 hover:text-rose-600 hover:bg-rose-50/80 transition-colors border-0"
          onClick={() => onDelete(account.id)}
          title="Xóa tài khoản"
          data-hoverable="true"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="my-5 flex flex-col items-center">
        {isCompleted ? (
          <div className="text-center py-2 flex items-center justify-center gap-2">
            <span className="text-xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-pink-500 via-rose-500 to-amber-500 animate-pulse flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-500 shrink-0 animate-spin" style={{ animationDuration: '3s' }} />
              {completionMessage}
            </span>
          </div>
        ) : (
          <div className="text-center">
            <span className="text-3xl font-extrabold font-mono tracking-wider text-slate-700 bg-pink-50/40 px-5 py-2 rounded-2xl border border-pink-100/30">
              {formatTime(remainingSeconds)}
            </span>
            <span className="block text-[10px] font-extrabold text-pink-400 mt-2.5 uppercase tracking-widest">
              Thời gian hồi phục
            </span>
          </div>
        )}
      </div>

      <RunningCatProgress percent={progressPercent} />

      <div className="flex items-center justify-between text-xs border-t border-pink-50/70 pt-3.5 mt-1">
        <span className="flex items-center gap-1.5 font-bold text-slate-400">
          <Calendar className="w-3.5 h-3.5 text-pink-300" />
          Hồi usage:
        </span>
        <span className="font-extrabold text-slate-500">
          {formattedResetTime}
        </span>
      </div>
    </Card>
  );
}, (prevProps, nextProps) => {
  return prevProps.account.id === nextProps.account.id 
    && prevProps.account.resetTime === nextProps.account.resetTime
    && prevProps.account.addedAt === nextProps.account.addedAt;
});

AccountCard.displayName = 'AccountCard';
