export interface CoachingCard {
  id: string;
  title: string;
  suggestion: string;
  category: 'sales' | 'product' | 'customer' | 'performance';
  priority: 'high' | 'medium' | 'low';
  auditScore: number;
  improvement: number;
  tags: string[];
  dismissed?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
