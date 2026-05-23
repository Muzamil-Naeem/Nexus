import React from 'react';
import { WalletTransaction } from '../../types';
import { formatCurrency } from '../../data/wallet';
import { Badge } from '../ui/Badge';

interface TransactionHistoryTableProps {
  transactions: WalletTransaction[];
}

const typeLabels: Record<WalletTransaction['type'], string> = {
  deposit: 'Deposit',
  withdraw: 'Withdraw',
  transfer: 'Transfer',
  funding: 'Deal funding',
};

const statusVariant: Record<
  WalletTransaction['status'],
  'success' | 'warning' | 'error'
> = {
  completed: 'success',
  pending: 'warning',
  failed: 'error',
};

export const TransactionHistoryTable: React.FC<TransactionHistoryTableProps> = ({
  transactions,
}) => {
  if (transactions.length === 0) {
    return (
      <p className="text-center text-sm text-slate-500 py-8">No transactions yet</p>
    );
  }

  return (
    <div className="overflow-x-auto -mx-2 sm:mx-0" data-tour="transactions">
      <table className="min-w-full divide-y divide-slate-200">
        <thead>
          <tr className="text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3 hidden sm:table-cell">Sender</th>
            <th className="px-4 py-3 hidden sm:table-cell">Receiver</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {transactions.map(tx => (
            <tr key={tx.id} className="hover:bg-slate-50">
              <td className="px-4 py-3 whitespace-nowrap text-slate-600">
                {new Date(tx.createdAt).toLocaleDateString()}
              </td>
              <td className="px-4 py-3 font-medium text-slate-900">
                {typeLabels[tx.type]}
              </td>
              <td className="px-4 py-3 font-semibold text-slate-900">
                {formatCurrency(tx.amount)}
              </td>
              <td className="px-4 py-3 hidden sm:table-cell text-slate-600">
                {tx.senderName}
              </td>
              <td className="px-4 py-3 hidden sm:table-cell text-slate-600">
                {tx.receiverName}
              </td>
              <td className="px-4 py-3">
                <Badge variant={statusVariant[tx.status]} size="sm">
                  {tx.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
