// Core data model types based on specifications

export interface User {
  userId: string;
  farcasterId?: string;
  email?: string;
  subscriptionTier: 'free' | 'pro' | 'enterprise';
  createdAt: Date;
}

export interface AudioRecord {
  recordId: string;
  userId: string;
  fileName: string;
  storageUrl: string;
  uploadTimestamp: Date;
  duration: number; // in seconds
  fileSize?: number; // in bytes
  mimeType?: string;
}

export interface Summary {
  summaryId: string;
  recordId: string;
  userId: string;
  transcription: string;
  summaryText: string;
  extractedActions: ActionPlanItem[];
  createdAt: Date;
  processingStatus: 'pending' | 'processing' | 'completed' | 'failed';
}

export interface ActionPlanItem {
  actionId: string;
  summaryId?: string;
  userId: string;
  actionText: string;
  dueDate?: Date;
  status: 'pending' | 'in-progress' | 'completed' | 'overdue';
  createdAt: Date;
  priority?: 'low' | 'medium' | 'high';
  category?: 'medication' | 'appointment' | 'lifestyle' | 'monitoring' | 'other';
}

// UI Component Props Types
export interface AudioUploaderProps {
  variant?: 'dragDrop' | 'button';
  onUpload: (file: File) => void;
  isUploading?: boolean;
  maxFileSize?: number; // in MB
  acceptedFormats?: string[];
}

export interface SummaryCardProps {
  summary: Summary;
  variant?: 'withActions' | 'compact';
  onViewDetails?: (summaryId: string) => void;
  onPlayAudio?: (recordId: string) => void;
}

export interface ActionItemProps {
  action: ActionPlanItem;
  variant?: 'checkbox' | 'reminder';
  onStatusChange?: (actionId: string, status: ActionPlanItem['status']) => void;
  onEdit?: (actionId: string) => void;
  onDelete?: (actionId: string) => void;
}

export interface AgentChatProps {
  variant?: 'compact';
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading?: boolean;
}

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
}

// API Response Types
export interface TranscriptionResponse {
  transcription: string;
  confidence: number;
  duration: number;
  status: 'completed' | 'failed';
  error?: string;
}

export interface SummaryResponse {
  summary: string;
  keyPoints: string[];
  actionItems: Omit<ActionPlanItem, 'actionId' | 'userId' | 'createdAt'>[];
  medicalTerms: MedicalTerm[];
}

export interface MedicalTerm {
  term: string;
  definition: string;
  category: 'diagnosis' | 'medication' | 'procedure' | 'symptom' | 'other';
}

// Subscription and Billing Types
export interface SubscriptionLimits {
  maxSummariesPerMonth: number;
  maxStorageGB: number;
  hasAdvancedSearch: boolean;
  hasActionPlanFeatures: boolean;
  hasFamilySharing: boolean;
}

export interface UsageStats {
  summariesUsed: number;
  storageUsed: number; // in GB
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
}

// Base MiniApp specific types
export interface MiniAppConfig {
  frameTitle: string;
  frameDescription: string;
  frameImage: string;
  primaryAction: {
    label: string;
    action: 'upload' | 'view-summary' | 'view-actions';
  };
  notifications: NotificationConfig[];
}

export interface NotificationConfig {
  type: 'summary-ready' | 'action-reminder' | 'subscription-update';
  enabled: boolean;
  timing?: string; // cron expression for scheduled notifications
}

// Error handling types
export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
}

// Storage and file handling types
export interface FileUploadProgress {
  fileName: string;
  progress: number; // 0-100
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  error?: string;
}

// Search and filtering types
export interface SearchFilters {
  dateRange?: {
    start: Date;
    end: Date;
  };
  categories?: ActionPlanItem['category'][];
  status?: ActionPlanItem['status'][];
  hasActions?: boolean;
  searchTerm?: string;
}

export interface SearchResults<T> {
  items: T[];
  totalCount: number;
  hasMore: boolean;
  nextCursor?: string;
}
