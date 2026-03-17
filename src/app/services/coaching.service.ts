import { Injectable, signal } from '@angular/core';
import { CoachingCard, ChatMessage } from '../models';

@Injectable({ providedIn: 'root' })
export class CoachingService {
  readonly coachingCards = signal<CoachingCard[]>([
    {
      id: 'cc-1',
      title: 'Upsell Protection Packages',
      suggestion: 'Your last 5 customers skipped the protection package. Lead with the "5-year worry-free driving" angle and mention the $500 savings vs dealer repairs.',
      category: 'sales',
      priority: 'high',
      auditScore: 62,
      improvement: 28,
      tags: ['upsell', 'protection', 'revenue'],
    },
    {
      id: 'cc-2',
      title: 'Follow Up on EV Leads',
      suggestion: 'You have 3 hot EV leads from last week that haven\'t been contacted in 4 days. The Model Y inventory is low — act now before stock runs out.',
      category: 'customer',
      priority: 'high',
      auditScore: 55,
      improvement: 35,
      tags: ['EV', 'follow-up', 'leads'],
    },
    {
      id: 'cc-3',
      title: 'Improve Closing Technique',
      suggestion: 'Your deals average 4.2 negotiations before close. Try the "assumptive close" technique — your win rate improves 22% when used on day-2 visits.',
      category: 'performance',
      priority: 'medium',
      auditScore: 74,
      improvement: 18,
      tags: ['closing', 'negotiation', 'technique'],
    },
    {
      id: 'cc-4',
      title: 'Highlight Financing Options',
      suggestion: 'Current 0.9% APR promotion ends in 8 days. Mention this urgency trigger early in conversation — leads to 31% faster decisions.',
      category: 'product',
      priority: 'medium',
      auditScore: 78,
      improvement: 12,
      tags: ['finance', 'APR', 'urgency'],
    },
  ]);

  readonly chatMessages = signal<ChatMessage[]>([
    {
      id: 'msg-1',
      role: 'assistant',
      content: 'Hi Sarah! 👋 I\'m your AI Sales Coach. I\'ve analyzed your performance this month — you\'re doing great! Your conversion rate is up 3.1%. How can I help you close more deals today?',
      timestamp: new Date(Date.now() - 300000),
    },
    {
      id: 'msg-2',
      role: 'user',
      content: 'What\'s my best upsell opportunity right now?',
      timestamp: new Date(Date.now() - 240000),
    },
    {
      id: 'msg-3',
      role: 'assistant',
      content: 'Great question! Based on your current customer pipeline, the **Premium Protection Package** has a 94% AI recommendation score for your next 3 appointments. Customers who viewed the Tesla Model Y are 3x more likely to add protection packages. I suggest leading with: "Most Model Y owners add our protection package — it pays for itself after just one repair."',
      timestamp: new Date(Date.now() - 180000),
    },
  ]);

  readonly isTyping = signal<boolean>(false);

  private readonly _aiResponses: string[] = [
    'Based on your sales data, your highest-margin opportunity today is the Extended Warranty Plus. Customers who buy EVs are 67% more likely to add extended coverage.',
    'I noticed your response time improved to 4.2 minutes — that\'s excellent! Leads contacted within 5 minutes are 9x more likely to convert. Keep it up! 🚀',
    'Your conversion rate peaks on Tuesday and Wednesday afternoons. I\'d recommend scheduling your most promising follow-ups during those windows.',
    'The current 0.9% APR promotion is a powerful urgency trigger. Try: "This rate is only available until the end of the month — shall we run the numbers?" — it increases closes by 31%.',
    'Looking at your pipeline, you have 3 customers who visited twice but haven\'t committed. A personalized video message increases re-engagement by 42%. Want me to draft one?',
  ];

  private _responseIndex = 0;

  sendMessage(content: string): void {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date(),
    };
    this.chatMessages.update(msgs => [...msgs, userMsg]);
    this.isTyping.set(true);

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        role: 'assistant',
        content: this._aiResponses[this._responseIndex % this._aiResponses.length],
        timestamp: new Date(),
      };
      this._responseIndex++;
      this.chatMessages.update(msgs => [...msgs, aiMsg]);
      this.isTyping.set(false);
    }, 1500);
  }

  dismissCard(id: string): void {
    this.coachingCards.update(cards =>
      cards.map(c => (c.id === id ? { ...c, dismissed: true } : c))
    );
  }
}
