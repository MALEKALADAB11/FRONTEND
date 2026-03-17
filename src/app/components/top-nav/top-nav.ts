import { Component, inject } from '@angular/core';
import { AdvisorService } from '../../services/advisor.service';
import { ThemeService } from '../../services/theme.service';
import { AvatarComponent } from '../avatar/avatar';

@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [AvatarComponent],
  templateUrl: './top-nav.html',
  styleUrl: './top-nav.scss',
})
export class TopNavComponent {
  protected readonly advisorService = inject(AdvisorService);
  protected readonly themeService = inject(ThemeService);

  notificationCount = 3;
}
