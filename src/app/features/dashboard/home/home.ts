import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ThemeService } from '../../../core/services/theme.service';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButtonModule,
    MatIconModule,
    MatCardModule,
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

  // Computed signals for reactive state (apenas para exibição nos cards)
  readonly currentTheme = this.themeService.currentTheme;
  readonly isDarkTheme = this.themeService.isDarkTheme;
  readonly isAutoTheme = this.themeService.isAutoTheme;

  // Template helper methods (apenas para exibição)
  getThemeLabel(): string {
    const theme = this.currentTheme();
    const labels: Record<string, string> = {
      light: 'Claro',
      dark: 'Escuro',
      auto: 'Automático'
    };
    return labels[theme] || 'Automático';
  }
}
