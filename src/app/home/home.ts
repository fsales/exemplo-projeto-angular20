import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from '../service/theme.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatChipsModule } from '@angular/material/chips';
import { provideNativeDateAdapter } from '@angular/material/core';

interface ThemeOption {
  readonly key: 'light' | 'dark' | 'auto';
  readonly label: string;
  readonly icon: string;
  readonly description: string;
}

interface DesignMetric {
  readonly value: string;
  readonly label: string;
}

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    MatMenuModule,
    MatToolbarModule,
    MatIconModule,
    MatTooltipModule,
    MatSelectModule,
    MatCardModule,
    MatSidenavModule,
    MatDatepickerModule,
    MatChipsModule,
  ],
  providers: [
    provideNativeDateAdapter()
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {
  private readonly themeService = inject(ThemeService);

  // State signals
  readonly showFiller = signal(false);

  // Theme options configuration
  readonly themeOptions: readonly ThemeOption[] = [
    {
      key: 'light',
      label: 'Tema Claro',
      icon: 'light_mode',
      description: 'Paleta Azure vibrante',
    },
    {
      key: 'dark',
      label: 'Tema Escuro',
      icon: 'dark_mode',
      description: 'Paleta Violet moderna',
    },
    {
      key: 'auto',
      label: 'Automático',
      icon: 'brightness_auto',
      description: 'Segue o sistema',
    },
  ] as const;

  // Design metrics data
  readonly designMetrics: readonly DesignMetric[] = [
    { value: '98%', label: 'Acessibilidade' },
    { value: 'A+', label: 'Performance' },
    { value: '100%', label: 'Material 3' },
    { value: '0ms', label: 'Lag' },
  ] as const;

  // Computed signals for reactive state
  readonly currentTheme = this.themeService.currentTheme;
  readonly isDarkTheme = this.themeService.isDarkTheme;
  readonly isAutoTheme = this.themeService.isAutoTheme;

  // Computed theme icon based on current theme
  readonly themeIcon = computed(() => {
    const theme = this.currentTheme();
    switch (theme) {
      case 'dark': return 'dark_mode';
      case 'light': return 'light_mode';
      default: return 'brightness_auto';
    }
  });
  // Methods for theme management
  onThemeChange(theme: 'light' | 'dark' | 'auto'): void {
    this.themeService.setTheme(theme);
  }

  onThemeToggle(): void {
    const current = this.currentTheme();
    if (current === 'light') {
      this.themeService.setTheme('dark');
    } else if (current === 'dark') {
      this.themeService.setTheme('auto');
    } else {
      this.themeService.setTheme('light');
    }
  }

  onFillerToggle(): void {
    this.showFiller.update(value => !value);
  }

  // Template helper methods
  isThemeActive(themeKey: string): boolean {
    return this.currentTheme() === themeKey;
  }

  getThemeLabel(): string {
    const theme = this.currentTheme();
    const labels: Record<string, string> = {
      light: 'Claro',
      dark: 'Escuro',
      auto: 'Automático'
    };
    return labels[theme] || 'Automático';
  }

  getTooltipText(): string {
    const currentTheme = this.isDarkTheme() ? 'escuro' : 'claro';
    return `Alternar para tema ${currentTheme === 'escuro' ? 'claro' : 'escuro'}`;
  }
}
