import { Component, input } from '@angular/core';

@Component({
  selector: 'app-avatar',
  standalone: true,
  templateUrl: './avatar.html',
  styleUrl: './avatar.scss',
})
export class AvatarComponent {
  readonly name = input<string>('');
  readonly initials = input<string>('');
  readonly size = input<'sm' | 'md' | 'lg' | 'xl'>('md');
  readonly status = input<'online' | 'offline' | 'away' | undefined>(undefined);
  readonly gradient = input<string | undefined>(undefined);
}
