import { Component, input, computed } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.scss',
})
export class ProgressBarComponent {
  readonly value = input<number>(0);
  readonly max = input<number>(100);
  readonly color = input<string | undefined>(undefined);
  readonly label = input<string | undefined>(undefined);
  readonly showValue = input<boolean>(false);
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly animated = input<boolean>(true);

  readonly percentage = computed(() => {
    const v = this.value();
    const m = this.max();
    if (m <= 0) return 0;
    return Math.min(100, Math.max(0, (v / m) * 100));
  });
}
