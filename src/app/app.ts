import { Component } from '@angular/core';
import { TopNavComponent } from './components/top-nav/top-nav';
import { DashboardLayoutComponent } from './components/dashboard-layout/dashboard-layout';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TopNavComponent, DashboardLayoutComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
