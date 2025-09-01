import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ThemeService } from '../../../core/services/theme.service';

interface ThemeOption {
  readonly key: 'light' | 'dark' | 'auto';
  readonly label: string;
  readonly icon: string;
  readonly description: string;
}

/**
 * Layout simplificado do dashboard (versão inicial)
 */
@Component({
  selector: 'app-dashboard-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule,
    MatTooltipModule
  ],
  templateUrl: './dashboard-layout-simple.component.html',
  styleUrls: ['./dashboard-layout-simple.component.scss']
})
export class DashboardLayoutComponent {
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

  // Computed signals for reactive state
  readonly currentTheme = this.themeService.currentTheme;
  readonly isDarkTheme = computed(() => this.themeService.isDarkTheme());

  /**
   * Alterna entre tema claro e escuro
   */
  onThemeToggle(): void {
    this.themeService.toggleTheme();
  }

  /**
   * Muda o tema específico
   */
  onThemeChange(theme: 'light' | 'dark' | 'auto'): void {
    this.themeService.setTheme(theme);
  }

  /**
   * Alterna a exibição do conteúdo extra
   */
  onFillerToggle(): void {
    this.showFiller.update(value => !value);
  }

  /**
   * Verifica se um tema está ativo
   */
  isThemeActive(themeKey: string): boolean {
    return this.currentTheme() === themeKey;
  }
}
