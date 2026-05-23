import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  ArrowLeftRight,
  HandCoins,
  CreditCard,
  Shield,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWallet } from '../../context/WalletContext';
import { PageHeader } from '../../components/layout/PageHeader';
import { WalletBalanceCard } from '../../components/payment/WalletBalanceCard';
import { TransactionHistoryTable } from '../../components/payment/TransactionHistoryTable';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { entrepreneurs } from '../../data/users';

type PaymentTab = 'deposit' | 'withdraw' | 'transfer' | 'fund';

const DEMO_OTP_NOTE = 'All payments are simulated — no real money is moved.';

export const PaymentsPage: React.FC = () => {
  const { user } = useAuth();
  const { balance, transactions, deposit, withdraw, transfer, fundDeal } = useWallet();
  const [tab, setTab] = useState<PaymentTab>('deposit');
  const [amount, setAmount] = useState('');
  const [receiverId, setReceiverId] = useState(entrepreneurs[0]?.id ?? '');
  const [dealName, setDealName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'stripe' | 'paypal'>('stripe');

  if (!user) return null;

  const parsedAmount = parseFloat(amount) || 0;
  const isInvestor = user.role === 'investor';

  const tabs: { id: PaymentTab; label: string; icon: React.ReactNode; investorOnly?: boolean }[] = [
    { id: 'deposit', label: 'Deposit', icon: <ArrowDownLeft size={18} /> },
    { id: 'withdraw', label: 'Withdraw', icon: <ArrowUpRight size={18} /> },
    { id: 'transfer', label: 'Transfer', icon: <ArrowLeftRight size={18} /> },
    { id: 'fund', label: 'Fund deal', icon: <HandCoins size={18} />, investorOnly: true },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'deposit') deposit(parsedAmount);
    else if (tab === 'withdraw') withdraw(parsedAmount);
    else if (tab === 'transfer') transfer(receiverId, parsedAmount);
    else if (tab === 'fund') fundDeal(receiverId, parsedAmount, dealName || 'Investment round');
    setAmount('');
  };

  return (
    <div className="page-content">
      <PageHeader
        title="Payments"
        description="Stripe & PayPal-style wallet — deposit, withdraw, transfer, and fund startups."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1" data-tour="payments-wallet">
          <WalletBalanceCard balance={balance} />
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600">
            <Shield size={14} />
            {DEMO_OTP_NOTE}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card data-tour="payments-actions">
            <CardHeader className="border-b border-slate-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="text-heading-sm text-slate-900">Payment actions</h2>
                <div className="flex rounded-lg border border-slate-200 p-0.5 bg-slate-50">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('stripe')}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'stripe'
                        ? 'bg-slate-900 text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <CreditCard size={14} />
                    Stripe
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                      paymentMethod === 'paypal'
                        ? 'bg-[#0070ba] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    PayPal
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardBody className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {tabs
                  .filter(t => !t.investorOnly || isInvestor)
                  .map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTab(t.id)}
                      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                        tab === t.id
                          ? 'bg-primary-600 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {t.icon}
                      {t.label}
                    </button>
                  ))}
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs text-slate-500">
                  Processing via <Badge variant="gray" size="sm">{paymentMethod === 'stripe' ? 'Stripe' : 'PayPal'}</Badge> (mock)
                </p>

                <Input
                  label="Amount (USD)"
                  type="number"
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  fullWidth
                  required
                />

                {(tab === 'transfer' || tab === 'fund') && (
                  <div>
                    <label className="label-base">
                      {tab === 'fund' ? 'Entrepreneur / startup' : 'Recipient'}
                    </label>
                    <select
                      value={receiverId}
                      onChange={e => setReceiverId(e.target.value)}
                      className="input-base w-full border-2 border-gray-300"
                    >
                      {entrepreneurs.map(e => (
                        <option key={e.id} value={e.id}>
                          {e.startupName} — {e.name}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {tab === 'fund' && (
                  <Input
                    label="Deal name"
                    value={dealName}
                    onChange={e => setDealName(e.target.value)}
                    placeholder="e.g. Series A — TechWave AI"
                    fullWidth
                  />
                )}

                <Button type="submit" fullWidth size="lg">
                  {tab === 'deposit' && 'Deposit funds'}
                  {tab === 'withdraw' && 'Withdraw funds'}
                  {tab === 'transfer' && 'Send transfer'}
                  {tab === 'fund' && 'Fund deal'}
                </Button>
              </form>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-heading-sm text-slate-900">Transaction history</h2>
            </CardHeader>
            <CardBody>
              <TransactionHistoryTable transactions={transactions} />
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
};
