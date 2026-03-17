export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  initials: string;
  status: 'online' | 'offline' | 'away';
  rank: number;
  score: number;
  sales: number;
  conversion: number;
  target: number;
  trend: 'up' | 'down' | 'stable';
}
