import { Injectable, signal, computed } from '@angular/core';
import { Advisor, AdvisorCredential } from '../models';

@Injectable({ providedIn: 'root' })
export class AdvisorService {
  readonly advisor = signal<Advisor>({
    id: 'adv-001',
    name: 'Sarah Mitchell',
    role: 'Senior Sales Advisor',
    store: 'AutoPlex Downtown',
    storeId: 'APD-001',
    initials: 'SM',
    status: 'online',
    rating: 4.8,
    yearsExperience: 7,
    certifications: ['Master Sales Certified', 'EV Specialist', 'Finance & Insurance Pro'],
    phone: '+1 (555) 234-5678',
    email: 'sarah.mitchell@autoplex.com',
  });

  readonly credentials = signal<AdvisorCredential[]>([
    { id: 'cred-1', name: 'Master Sales', icon: '🏆', color: '#d97706', earned: true },
    { id: 'cred-2', name: 'EV Specialist', icon: '⚡', color: '#059669', earned: true },
    { id: 'cred-3', name: 'F&I Pro', icon: '💼', color: '#7c3aed', earned: true },
    { id: 'cred-4', name: 'Top Performer', icon: '⭐', color: '#dc2626', earned: false },
  ]);

  readonly getAdvisor = computed(() => this.advisor());

  updateStatus(status: 'online' | 'offline' | 'away'): void {
    this.advisor.update(a => ({ ...a, status }));
  }
}
