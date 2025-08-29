import { Component, inject, model, OnInit, computed } from '@angular/core';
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

@Component({
  selector: 'app-home',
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
export class Home implements OnInit {
  private readonly themeService = inject(ThemeService);

  // Signals computados para reatividade
  protected currentTheme = this.themeService.currentTheme;
  protected isDarkTheme = this.themeService.isDarkTheme;
  protected isAutoTheme = this.themeService.isAutoTheme;

  // Ícones dinâmicos baseados no tema
  protected themeIcon = computed(() => {
    const theme = this.currentTheme();
    switch (theme) {
      case 'dark': return 'dark_mode';
      case 'light': return 'light_mode';
      default: return 'brightness_auto';
    }
  });

  protected showFiller = false;
  selected = model<Date | null>(new Date());

  ngOnInit(): void {
    // O serviço já inicializa automaticamente baseado na preferência salva
    console.log('Tema inicial:', this.currentTheme());
  }

  /**
   * Alterna entre os temas: light -> dark -> auto -> light...
   */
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

  /**
   * Define tema específico via seletor
   */
  onThemeChange(theme: 'light' | 'dark' | 'auto'): void {
    this.themeService.setTheme(theme);
  }

  /**
   * Obtém o label do tema atual para exibição
   */
  getThemeLabel(): string {
    const theme = this.currentTheme();
    const labels = {
      light: 'Claro',
      dark: 'Escuro',
      auto: 'Automático'
    };
    return labels[theme] || 'Automático';
  }
}
