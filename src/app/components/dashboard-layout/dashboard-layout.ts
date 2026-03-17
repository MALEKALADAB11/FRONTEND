import { Component, inject, signal } from '@angular/core';
import { ThemeService } from '../../services/theme.service';
import { DashboardService } from '../../services/dashboard.service';
import { ProductService } from '../../services/product.service';
import { SidebarComponent } from '../sidebar/sidebar';
import { KpiCardComponent } from '../kpi-card/kpi-card';
import { PerformanceTableComponent } from '../performance-table/performance-table';
import { ProductCardComponent } from '../product-card/product-card';
import { ChatPanelComponent } from '../chat-panel/chat-panel';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [
    SidebarComponent,
    KpiCardComponent,
    PerformanceTableComponent,
    ProductCardComponent,
    ChatPanelComponent,
  ],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss',
})
export class DashboardLayoutComponent {
  protected readonly themeService = inject(ThemeService);
  protected readonly dashboardService = inject(DashboardService);
  protected readonly productService = inject(ProductService);

  readonly sidebarCollapsed = signal(false);
  readonly chatOpen = signal(true);

  readonly categories = ['All', 'EV', 'Luxury', 'Sedan', 'Protection', 'Finance'];

  toggleSidebar(): void {
    this.sidebarCollapsed.update(v => !v);
  }

  toggleChat(): void {
    this.chatOpen.update(v => !v);
  }
}
