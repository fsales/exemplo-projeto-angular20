import { Injectable, signal, computed, inject, DOCUMENT } from '@angular/core';

/**
 * Service para gerenciamento avançado de temas
 * Implementa Material Design 3 com suporte completo a dark/light mode
 * Moved to core/services para melhor organização
 */
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private document = inject(DOCUMENT);

  // Signal para o tema atual
  private _currentTheme = signal<'light' | 'dark' | 'auto'>('auto');

  // Signal computado que resolve o tema efetivo baseado na preferência do sistema
  public currentTheme = computed(() => {
    const theme = this._currentTheme();
    if (theme === 'auto') {
      return this.getSystemPreference();
    }
    return theme;
  });

  // Signal para detectar mudanças na preferência do sistema
  private _systemPreference = signal<'light' | 'dark'>('light');

  constructor() {
    this.initializeTheme();
    this.setupSystemPreferenceListener();
  }

  /**
   * Define o tema da aplicação
   * @param theme - 'light', 'dark' ou 'auto' para seguir a preferência do sistema
   */
  public setTheme(theme: 'light' | 'dark' | 'auto') {
    this._currentTheme.set(theme);
    this.saveThemePreference(theme);
    this.applyTheme(this.currentTheme());
  }

  /**
   * Alterna entre tema claro e escuro
   */
  public toggleTheme() {
    const current = this.currentTheme();
    this.setTheme(current === 'light' ? 'dark' : 'light');
  }

  /**
   * Obtém a preferência de tema do sistema
   */
  private getSystemPreference(): 'light' | 'dark' {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  /**
   * Configura listener para mudanças na preferência do sistema
   */
  private setupSystemPreferenceListener() {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

      // Atualiza o signal quando a preferência do sistema muda
      mediaQuery.addEventListener('change', (e) => {
        this._systemPreference.set(e.matches ? 'dark' : 'light');

        // Se o tema está em auto, aplica a nova preferência
        if (this._currentTheme() === 'auto') {
          this.applyTheme(this.currentTheme());
        }
      });

      // Define o valor inicial
      this._systemPreference.set(mediaQuery.matches ? 'dark' : 'light');
    }
  }

  /**
   * Inicializa o tema baseado na preferência salva ou sistema
   */
  private initializeTheme() {
    const savedTheme = this.getThemePreference();
    this._currentTheme.set(savedTheme);
    this.applyTheme(this.currentTheme());
  }

  /**
   * Aplica o tema ao DOM com transições suaves
   */
  private applyTheme(theme: 'light' | 'dark') {
    const body = this.document.body;

    // Remove classes anteriores
    body.classList.remove('light-theme', 'dark-theme');

    // Adiciona a classe do tema atual
    body.classList.add(`${theme}-theme`);

    // Atualiza meta tag para StatusBar no mobile
    this.updateStatusBarColor(theme);

    // Dispara evento customizado para outros componentes
    this.document.dispatchEvent(new CustomEvent('theme-changed', {
      detail: { theme }
    }));
  }

  /**
   * Atualiza a cor da StatusBar no mobile
   */
  private updateStatusBarColor(theme: 'light' | 'dark') {
    const metaTag = this.document.querySelector('meta[name="theme-color"]') as HTMLMetaElement;

    if (metaTag) {
      const colors = {
        light: '#2196f3', // Azul moderno para tema claro
        dark: '#a855f7'   // Roxo moderno para tema escuro
      };
      metaTag.content = colors[theme];
    }
  }

  /**
   * Salva a preferência de tema no localStorage
   */
  private saveThemePreference(theme: 'light' | 'dark' | 'auto') {
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme-preference', theme);
    }
  }

  /**
   * Recupera a preferência de tema do localStorage
   */
  private getThemePreference(): 'light' | 'dark' | 'auto' {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-preference') as 'light' | 'dark' | 'auto';
      return saved || 'auto';
    }
    return 'auto';
  }

  /**
   * Verifica se o tema escuro está ativo
   */
  public isDarkTheme = computed(() => this.currentTheme() === 'dark');

  /**
   * Verifica se está usando a preferência automática do sistema
   */
  public isAutoTheme = computed(() => this._currentTheme() === 'auto');
}
