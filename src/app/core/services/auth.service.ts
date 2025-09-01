import { Injectable, signal, computed } from '@angular/core';

export interface User {
  readonly id: string;
  readonly email: string;
  readonly name: string;
  readonly role: 'admin' | 'user';
  readonly avatar?: string;
}

export interface AuthState {
  readonly user: User | null;
  readonly isAuthenticated: boolean;
  readonly isLoading: boolean;
  readonly error: string | null;
}

/**
 * Service centralizado para gerenciamento de autenticação
 * Usa signals para estado reativo (Angular 20 best practice)
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Estado privado usando signals
  private readonly _authState = signal<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null
  });

  // Seletores públicos computados (read-only)
  public readonly authState = this._authState.asReadonly();
  public readonly user = computed(() => this._authState().user);
  public readonly isAuthenticated = computed(() => this._authState().isAuthenticated);
  public readonly isLoading = computed(() => this._authState().isLoading);
  public readonly error = computed(() => this._authState().error);

  constructor() {
    this.initializeAuth();
  }

  /**
   * Inicializa o estado de autenticação baseado no localStorage
   */
  private initializeAuth(): void {
    if (typeof window === 'undefined') return;

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const userData = localStorage.getItem('userData');

    if (isLoggedIn && userData) {
      try {
        const user: User = JSON.parse(userData);
        this._authState.update(state => ({
          ...state,
          user,
          isAuthenticated: true
        }));
      } catch (error) {
        this.logout();
      }
    }
  }

  /**
   * Realiza login do usuário
   */
  async login(credentials: { email: string; password: string }): Promise<boolean> {
    this._authState.update(state => ({
      ...state,
      isLoading: true,
      error: null
    }));

    try {
      // Simula chamada à API (substitua pela implementação real)
      await this.simulateApiCall();

      // Mock user data (substitua pela resposta real da API)
      const mockUser: User = {
        id: '1',
        email: credentials.email,
        name: 'Usuário Exemplo',
        role: 'user'
      };

      // Salva no localStorage
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('userData', JSON.stringify(mockUser));

      this._authState.update(state => ({
        ...state,
        user: mockUser,
        isAuthenticated: true,
        isLoading: false
      }));

      return true;
    } catch (error) {
      this._authState.update(state => ({
        ...state,
        isLoading: false,
        error: 'Credenciais inválidas'
      }));
      return false;
    }
  }

  /**
   * Realiza logout do usuário
   */
  logout(): void {
    // Remove dados do localStorage
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userData');

    // Reseta o estado
    this._authState.update(state => ({
      ...state,
      user: null,
      isAuthenticated: false,
      error: null
    }));
  }

  /**
   * Atualiza informações do usuário
   */
  updateUser(userUpdates: Partial<User>): void {
    const currentUser = this.user();
    if (!currentUser) return;

    const updatedUser = { ...currentUser, ...userUpdates };

    localStorage.setItem('userData', JSON.stringify(updatedUser));

    this._authState.update(state => ({
      ...state,
      user: updatedUser
    }));
  }

  /**
   * Limpa erros de autenticação
   */
  clearError(): void {
    this._authState.update(state => ({
      ...state,
      error: null
    }));
  }

  /**
   * Simula chamada à API (remover em produção)
   */
  private simulateApiCall(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(resolve, 1000);
    });
  }

  /**
   * Verifica se o usuário tem determinada role
   */
  hasRole(role: User['role']): boolean {
    return this.user()?.role === role || false;
  }

  /**
   * Verifica se o usuário é admin
   */
  isAdmin = computed(() => this.hasRole('admin'));
}
