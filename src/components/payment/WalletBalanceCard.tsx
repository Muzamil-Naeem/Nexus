import React from 'react';
import { Link } from 'react-router-dom';
import { Wallet, ArrowRight } from 'lucide-react';
import { formatCurrency } from '../../data/wallet';
import { Card, CardBody } from '../ui/Card';
import { Button } from '../ui/Button';

interface WalletBalanceCardProps {
  balance: number;
  compact?: boolean;
}

export const WalletBalanceCard: React.FC<WalletBalanceCardProps> = ({ balance, compact = false }) => {
  return (
    <Card
      className="overflow-hidden border-0 bg-gradient-to-br from-slate-900 via-slate-800 to-primary-900 text-white shadow-lg"
      data-tour="wallet-balance"
    >
      <CardBody className={compact ? 'p-5' : 'p-6'}>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-slate-300 text-sm">
              <Wallet size={18} />
              <span>Wallet balance</span>
            </div>
            <p className={`font-bold mt-2 ${compact ? 'text-2xl' : 'text-3xl'}`}>
              {formatCurrency(balance)}
            </p>
            <p className="text-xs text-slate-400 mt-1">Available · Simulation only</p>
          </div>
          <div className="rounded-lg bg-white/10 px-3 py-1 text-xs font-medium">USD</div>
        </div>
        {!compact && (
          <Link to="/payments" className="mt-4 inline-block">
            <Button
              variant="secondary"
              size="sm"
              className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              rightIcon={<ArrowRight size={16} />}
            >
              Open payments
            </Button>
          </Link>
        )}
      </CardBody>
    </Card>
  );
};
