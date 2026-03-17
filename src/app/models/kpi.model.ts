export interface KPI {
  id: string;
  label: string;
  value: string | number;
  unit?: string;
  change: number;
  changeType: 'increase' | 'decrease' | 'neutral';
  trend: number[];
  color?: string;
  icon?: string;
  target?: number;
  current?: number;
}

export interface KPIMini {
  label: string;
  value: string | number;
  color: string;
}
