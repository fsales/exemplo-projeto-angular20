import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export type ButtonVariant = 'basic' | 'raised' | 'stroked' | 'flat' | 'icon' | 'fab' | 'mini-fab';
export type ButtonColor = 'primary' | 'accent' | 'warn' | undefined;

/**
 * Componente de botão reutilizável e acessível
 * Baseado no Material Design 3 com extensões customizadas
 */
@Component({
  selector: 'app-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  // Inputs usando a nova API de signals
  readonly variant = input<ButtonVariant>('basic');
  readonly color = input<ButtonColor>();
  readonly text = input<string>('');
  readonly icon = input<string>('');
  readonly disabled = input<boolean>(false);
  readonly loading = input<boolean>(false);
  readonly ariaLabel = input<string>('');
  readonly customClass = input<string>('');

  // Output usando a nova API
  readonly clicked = output<void>();

  /**
   * Manipula o clique do botão
   */
  handleClick(): void {
    if (!this.disabled() && !this.loading()) {
      this.clicked.emit();
    }
  }

  /**
   * Gera classes CSS customizadas
   */
  getButtonClasses(): string {
    const classes: string[] = [];

    if (this.customClass()) {
      classes.push(this.customClass());
    }

    if (this.loading()) {
      classes.push('loading');
    }

    return classes.join(' ');
  }
}
