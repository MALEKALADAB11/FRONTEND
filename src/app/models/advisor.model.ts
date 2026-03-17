export interface Advisor {
  id: string;
  name: string;
  role: string;
  store: string;
  storeId: string;
  avatar?: string;
  initials: string;
  status: 'online' | 'offline' | 'away';
  rating: number;
  yearsExperience: number;
  certifications: string[];
  phone?: string;
  email?: string;
}

export interface AdvisorCredential {
  id: string;
  name: string;
  icon: string;
  color: string;
  earned: boolean;
}
