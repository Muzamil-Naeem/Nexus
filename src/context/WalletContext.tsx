import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from './AuthContext';
import { WalletTransaction } from '../types';
import {
  deposit as depositFunds,
  fundDeal as fundDealTransfer,
  getTransactionsForUser,
  getWalletBalance,
  transfer as transferFunds,
  withdraw as withdrawFunds,
} from '../data/wallet';

interface WalletContextValue {
  balance: number;
  transactions: WalletTransaction[];
  deposit: (amount: number) => void;
  withdraw: (amount: number) => void;
  transfer: (receiverId: string, amount: number) => void;
  fundDeal: (entrepreneurId: string, amount: number, dealName: string) => void;
}

const WalletContext = createContext<WalletContextValue | undefined>(undefined);

export const WalletProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion(v => v + 1), []);

  const value = useMemo<WalletContextValue>(() => {
    void version;
    const userId = user?.id ?? '';

    return {
      balance: userId ? getWalletBalance(userId) : 0,
      transactions: userId ? getTransactionsForUser(userId) : [],
      deposit: amount => {
        if (!user) return;
        const result = depositFunds(user.id, amount);
        if ('error' in result) {
          toast.error(result.error);
          return;
        }
        toast.success('Deposit completed');
        refresh();
      },
      withdraw: amount => {
        if (!user) return;
        const result = withdrawFunds(user.id, amount);
        if ('error' in result) {
          toast.error(result.error);
          return;
        }
        toast.success('Withdrawal completed');
        refresh();
      },
      transfer: (receiverId, amount) => {
        if (!user) return;
        const result = transferFunds(user.id, receiverId, amount);
        if ('error' in result) {
          toast.error(result.error);
          return;
        }
        toast.success('Transfer completed');
        refresh();
      },
      fundDeal: (entrepreneurId, amount, dealName) => {
        if (!user) return;
        const result = fundDealTransfer(user.id, entrepreneurId, amount, dealName);
        if ('error' in result) {
          toast.error(result.error);
          return;
        }
        toast.success(`Funded ${dealName} successfully`);
        refresh();
      },
    };
  }, [user, version, refresh]);

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};

export const useWallet = (): WalletContextValue => {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
};
