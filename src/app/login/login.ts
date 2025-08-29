import { Component, OnInit, inject, DestroyRef, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { merge } from 'rxjs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements OnInit {

  loginForm!: FormGroup;
  private destroyRef = inject(DestroyRef);
  
  // Controle de visibilidade da senha
  hidePassword = true;

  // Signals para mensagens de erro em tempo real
  emailError = signal('');
  passwordError = signal('');

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });

    // Observa mudanças nos campos para atualizar validações em tempo real
    this.setupFormValidation();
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

  login(): void {
    if (this.loginForm.valid) {
      const { email, password } = this.loginForm.value;
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/home']);
    } else {
      this.markAllFieldsAsTouched();
    }
  }

  private markAllFieldsAsTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      this.loginForm.get(key)?.markAsTouched();
    });
  }

  // Método melhorado para obter erros do email
  getEmailErrorMessage(): string {
    return this.emailError();
  }

  // Método melhorado para obter erros da senha
  getPasswordErrorMessage(): string {
    return this.passwordError();
  }

  // Método para verificar se um campo específico é inválido
  isFieldInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);
    return !!(field?.invalid && field?.touched);
  }
}
