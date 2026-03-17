import { Component, input, computed } from '@angular/core';
import { KPI } from '../../models';

@Component({
  selector: 'app-kpi-card',
  standalone: true,
  templateUrl: './kpi-card.html',
  styleUrl: './kpi-card.scss',
})
export class KpiCardComponent {
  readonly kpi = input.required<KPI>();

  readonly trendIndicator = computed(() => {
    const t = this.kpi().changeType;
    if (t === 'increase') return '▲';
    if (t === 'decrease') return '▼';
    return '→';
  });

  readonly trendClass = computed(() => {
    const t = this.kpi().changeType;
    if (t === 'increase') return 'positive';
    if (t === 'decrease') return 'negative';
    return 'neutral';
  });

  readonly maxTrend = computed(() => Math.max(...this.kpi().trend));
  readonly barHeights = computed(() =>
    this.kpi().trend.map(v => Math.round((v / this.maxTrend()) * 100))
  );
}
