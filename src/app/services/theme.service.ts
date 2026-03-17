import { Injectable, signal, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly isDarkMode = signal<boolean>(false);

  constructor() {
    const saved = localStorage.getItem('theme');
    const prefersDark = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false;
    const initialDark = saved ? saved === 'dark' : prefersDark;
    this.isDarkMode.set(initialDark);
    this._applyTheme(initialDark);

    effect(() => {
      const dark = this.isDarkMode();
      this._applyTheme(dark);
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    });
  }

  toggleTheme(): void {
    this.isDarkMode.update(v => !v);
  }

  setTheme(dark: boolean): void {
    this.isDarkMode.set(dark);
  }

  private _applyTheme(dark: boolean): void {
    document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
  }
}
