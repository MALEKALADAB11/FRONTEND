import { Component, input } from '@angular/core';
import { KPIMini } from '../../models';

@Component({
  selector: 'app-kpi-mini',
  standalone: true,
  templateUrl: './kpi-mini.html',
  styleUrl: './kpi-mini.scss',
})
export class KpiMiniComponent {
  readonly kpi = input.required<KPIMini>();
}
