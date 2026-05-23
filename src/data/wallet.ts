import { TransactionStatus, TransactionType, Wallet, WalletTransaction } from '../types';
import { findUserById } from './users';

const STORAGE_KEY = 'business_nexus_wallet';

const defaultWallets: Wallet[] = [
  { userId: 'e1', balance: 125_000, currency: 'USD' },
  { userId: 'e2', balance: 48_500, currency: 'USD' },
  { userId: 'e3', balance: 92_000, currency: 'USD' },
  { userId: 'i1', balance: 520_000, currency: 'USD' },
  { userId: 'i2', balance: 890_000, currency: 'USD' },
  { userId: 'i3', balance: 1_200_000, currency: 'USD' },
];

const defaultTransactions: WalletTransaction[] = [
  {
    id: 'tx1',
    userId: 'i1',
    type: 'funding',
    amount: 50_000,
    senderId: 'i1',
    receiverId: 'e1',
    senderName: 'Michael Rodriguez',
    receiverName: 'Sarah Johnson',
    status: 'completed',
    description: 'Seed funding — TechWave AI',
    createdAt: '2026-05-10T14:00:00Z',
  },
  {
    id: 'tx2',
    userId: 'e1',
    type: 'deposit',
    amount: 10_000,
    senderId: 'e1',
    receiverId: 'e1',
    senderName: 'Sarah Johnson',
    receiverName: 'Sarah Johnson',
    status: 'completed',
    description: 'Wallet deposit',
    createdAt: '2026-05-12T09:30:00Z',
  },
];

export const wallets: Wallet[] = [...defaultWallets];
export const transactions: WalletTransaction[] = [...defaultTransactions];

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ wallets, transactions }));
  } catch {
    // ignore
  }
}

function hydrate() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as { wallets?: Wallet[]; transactions?: WalletTransaction[] };
    if (parsed.wallets?.length) wallets.splice(0, wallets.length, ...parsed.wallets);
    if (parsed.transactions?.length) transactions.splice(0, transactions.length, ...parsed.transactions);
  } catch {
    // defaults
  }
}

hydrate();

function ensureWallet(userId: string): Wallet {
  let wallet = wallets.find(w => w.userId === userId);
  if (!wallet) {
    wallet = { userId, balance: 0, currency: 'USD' };
    wallets.push(wallet);
  }
  return wallet;
}

export const getWalletBalance = (userId: string): number => {
  return ensureWallet(userId).balance;
};

export const getTransactionsForUser = (userId: string): WalletTransaction[] => {
  return transactions
    .filter(
      tx =>
        tx.userId === userId ||
        tx.senderId === userId ||
        tx.receiverId === userId,
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

const recordTransaction = (
  userId: string,
  type: TransactionType,
  amount: number,
  senderId: string,
  receiverId: string,
  description: string,
  status: TransactionStatus = 'completed',
): WalletTransaction => {
  const sender = findUserById(senderId);
  const receiver = findUserById(receiverId);

  const tx: WalletTransaction = {
    id: `tx${Date.now()}`,
    userId,
    type,
    amount,
    senderId,
    receiverId,
    senderName: sender?.name ?? 'Unknown',
    receiverName: receiver?.name ?? 'Unknown',
    status,
    description,
    createdAt: new Date().toISOString(),
  };

  transactions.unshift(tx);
  persist();
  return tx;
};

export const deposit = (userId: string, amount: number): WalletTransaction | { error: string } => {
  if (amount <= 0) return { error: 'Amount must be positive' };
  const wallet = ensureWallet(userId);
  wallet.balance += amount;
  const tx = recordTransaction(userId, 'deposit', amount, userId, userId, 'Wallet deposit');
  persist();
  return tx;
};

export const withdraw = (userId: string, amount: number): WalletTransaction | { error: string } => {
  if (amount <= 0) return { error: 'Amount must be positive' };
  const wallet = ensureWallet(userId);
  if (wallet.balance < amount) return { error: 'Insufficient balance' };
  wallet.balance -= amount;
  const tx = recordTransaction(userId, 'withdraw', amount, userId, userId, 'Wallet withdrawal');
  persist();
  return tx;
};

export const transfer = (
  senderId: string,
  receiverId: string,
  amount: number,
): WalletTransaction | { error: string } => {
  if (amount <= 0) return { error: 'Amount must be positive' };
  if (senderId === receiverId) return { error: 'Cannot transfer to yourself' };

  const senderWallet = ensureWallet(senderId);
  if (senderWallet.balance < amount) return { error: 'Insufficient balance' };

  const receiverWallet = ensureWallet(receiverId);
  senderWallet.balance -= amount;
  receiverWallet.balance += amount;

  const sender = findUserById(senderId);
  const receiver = findUserById(receiverId);
  const tx = recordTransaction(
    senderId,
    'transfer',
    amount,
    senderId,
    receiverId,
    `Transfer to ${receiver?.name ?? receiverId}`,
  );
  recordTransaction(
    receiverId,
    'transfer',
    amount,
    senderId,
    receiverId,
    `Received from ${sender?.name ?? senderId}`,
  );
  persist();
  return tx;
};

export const fundDeal = (
  investorId: string,
  entrepreneurId: string,
  amount: number,
  dealName: string,
): WalletTransaction | { error: string } => {
  if (amount <= 0) return { error: 'Amount must be positive' };

  const investorWallet = ensureWallet(investorId);
  if (investorWallet.balance < amount) return { error: 'Insufficient balance' };

  const entrepreneurWallet = ensureWallet(entrepreneurId);
  investorWallet.balance -= amount;
  entrepreneurWallet.balance += amount;

  const tx = recordTransaction(
    investorId,
    'funding',
    amount,
    investorId,
    entrepreneurId,
    `Deal funding — ${dealName}`,
  );
  recordTransaction(
    entrepreneurId,
    'funding',
    amount,
    investorId,
    entrepreneurId,
    `Funding received — ${dealName}`,
  );
  persist();
  return tx;
};

export const formatCurrency = (amount: number, currency = 'USD'): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
