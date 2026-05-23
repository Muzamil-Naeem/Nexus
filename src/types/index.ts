export type UserRole = 'entrepreneur' | 'investor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl: string;
  bio: string;
  isOnline?: boolean;
  createdAt: string;
}

export interface Entrepreneur extends User {
  role: 'entrepreneur';
  startupName: string;
  pitchSummary: string;
  fundingNeeded: string;
  industry: string;
  location: string;
  foundedYear: number;
  teamSize: number;
}

export interface Investor extends User {
  role: 'investor';
  investmentInterests: string[];
  investmentStage: string[];
  portfolioCompanies: string[];
  totalInvestments: number;
  minimumInvestment: string;
  maximumInvestment: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatConversation {
  id: string;
  participants: string[];
  lastMessage?: Message;
  updatedAt: string;
}

export interface CollaborationRequest {
  id: string;
  investorId: string;
  entrepreneurId: string;
  message: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export type MeetingStatus = 'pending' | 'accepted' | 'declined';

export interface AvailabilitySlot {
  id: string;
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  notes: string;
  isAvailable: boolean;
}

export interface MeetingRequest {
  id: string;
  requesterId: string;
  requesteeId: string;
  date: string;
  startTime: string;
  endTime: string;
  message: string;
  status: MeetingStatus;
  createdAt: string;
}

export interface MeetingEvent {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  title: string;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  lastModified: string;
  shared: boolean;
  url: string;
  ownerId: string;
}

export type ChamberDocumentStatus = 'draft' | 'in_review' | 'signed';

export interface ChamberDocument {
  id: string;
  title: string;
  dealName: string;
  ownerId: string;
  status: ChamberDocumentStatus;
  fileName: string;
  fileType: string;
  fileDataUrl: string;
  signatureDataUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export type TransactionType = 'deposit' | 'withdraw' | 'transfer' | 'funding';
export type TransactionStatus = 'completed' | 'pending' | 'failed';

export interface WalletTransaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  senderId: string;
  receiverId: string;
  senderName: string;
  receiverName: string;
  status: TransactionStatus;
  description: string;
  createdAt: string;
}

export interface Wallet {
  userId: string;
  balance: number;
  currency: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (token: string, newPassword: string) => Promise<void>;
  updateProfile: (userId: string, updates: Partial<User>) => Promise<void>;
  validateCredentials: (email: string, password: string, role: UserRole) => Promise<boolean>;
  isAuthenticated: boolean;
  isLoading: boolean;
}