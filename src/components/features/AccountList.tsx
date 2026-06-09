import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AccountCard } from './AccountCard';
import { EmptyState } from './EmptyState';

interface Account {
  id: string;
  email: string;
  resetTime: string;
  addedAt: string;
}

interface AccountListProps {
  accounts: Account[];
  onDelete: (id: string) => void;
}

/**
 * AccountList Component.
 * Renders the accounts grid under an elegant counts bar.
 * Uses React.memo to prevent unnecessary layout recalculations
 * when the parent App state updates without altering the account list.
 */
export const AccountList = React.memo(({ accounts, onDelete }: AccountListProps) => {
  if (accounts.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="max-w-6xl mx-auto mt-12 px-4 pb-20">
      {/* Header details bar */}
      <div className="flex justify-between items-center mb-6 px-1">
        <h3 className="text-sm font-extrabold text-slate-500 tracking-wider uppercase">
          Tài khoản đang quản lý ({accounts.length})
        </h3>
        <span className="text-[10px] font-extrabold text-pink-500 bg-pink-100/60 border border-pink-200/20 px-3 py-1 rounded-full uppercase tracking-widest">
          ChatGPT Usage Reset
        </span>
      </div>

      {/* Grid of Cards with smooth layout shifting */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {accounts.map((account) => (
            <motion.div
              key={account.id}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20, transition: { duration: 0.25 } }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
            >
              <AccountCard account={account} onDelete={onDelete} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}, (prev, next) => 
  prev.accounts.length === next.accounts.length &&
  prev.accounts.every((a, i) => a.id === next.accounts[i].id)
);

AccountList.displayName = 'AccountList';
