import { ChangeDetectionStrategy, Component, inject, DestroyRef, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { merge } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);

  loginForm!: FormGroup;

  readonly hidePassword = signal(true);
  readonly emailError = signal('');
  readonly passwordError = signal('');

  // Usando o estado do AuthService para loading
  readonly isLoading = this.authService.isLoading;

  constructor() {
    this.initializeForm();
    this.setupFormValidation();
  }

  private initializeForm(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  private setupFormValidation(): void {
    // Observa mudanças no email
    merge(
      this.loginForm.get('email')!.statusChanges,
      this.loginForm.get('email')!.valueChanges
    ).pipe(takeUntilDestroyed(this.destroyRef))
     .subscribe(() => {
       this.updateEmailError();
     });

    // Observa mudanças na senha
    merge(
      this.loginForm.get('password')!.statusChanges,
      this.loginForm.get('password')!.valueChanges
    ).pipe(takeUntilDestroyed(this.destroyRef))
     .subscribe(() => {
       this.updatePasswordError();
     });
  }

  private updateEmailError(): void {
    const emailControl = this.loginForm.get('email');

    if (emailControl?.touched) {
      if (emailControl.hasError('required')) {
        this.emailError.set('E-mail é obrigatório');
      } else if (emailControl.hasError('email')) {
        this.emailError.set('Por favor, insira um e-mail válido');
      } else {
        this.emailError.set('');
      }
    }
  }

  private updatePasswordError(): void {
    const passwordControl = this.loginForm.get('password');

    if (passwordControl?.touched) {
      if (passwordControl.hasError('required')) {
        this.passwordError.set('Senha é obrigatória');
      } else if (passwordControl.hasError('minlength')) {
        const requiredLength = passwordControl.getError('minlength')?.requiredLength;
        const actualLength = passwordControl.getError('minlength')?.actualLength;
        this.passwordError.set(`Senha deve ter pelo menos ${requiredLength} caracteres (atual: ${actualLength})`);
      } else {
        this.passwordError.set('');
      }
    }
  }

  /**
   * Realiza o login (versão simplificada)
   */
  async login(): Promise<void> {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;

      try {
        const success = await this.authService.login({ email, password });

        if (success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.emailError.set('Credenciais inválidas');
          this.passwordError.set('Credenciais inválidas');
        }
      } catch (error) {
        console.error('Erro durante o login:', error);
        this.emailError.set('Erro interno. Tente novamente.');
        this.passwordError.set('Erro interno. Tente novamente.');
      }
    } else {
      this.markAllFieldsAsTouched();
    }
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      this.loginForm.get(key)?.markAsTouched();
    });
  }

  /**
   * Limpa erros de autenticação (versão simplificada)
   */
  clearAuthError(): void {
    this.authService.clearError();
    this.emailError.set('');
    this.passwordError.set('');
  }

  getEmailErrorMessage(): string {
    return this.emailError();
  }

  getPasswordErrorMessage(): string {
    return this.passwordError();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field?.invalid && field?.touched);
  }

  togglePasswordVisibility(): void {
    this.hidePassword.update(value => !value);
  }
}
