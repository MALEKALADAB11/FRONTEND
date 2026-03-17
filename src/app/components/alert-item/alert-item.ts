import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Alert } from '../../models';

@Component({
  selector: 'app-alert-item',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './alert-item.html',
  styleUrl: './alert-item.scss',
})
export class AlertItemComponent {
  readonly alert = input.required<Alert>();
  readonly dismissed = output<string>();
  readonly actionClicked = output<Alert>();

  readonly iconMap: Record<string, string> = {
    urgent: '🚨',
    warning: '⚠️',
    info: 'ℹ️',
    success: '✅',
  };

  getIcon(): string {
    return this.iconMap[this.alert().type] ?? 'ℹ️';
  }

  dismiss(): void {
    this.dismissed.emit(this.alert().id);
  }

  onAction(): void {
    this.actionClicked.emit(this.alert());
  }
}
