import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent {
  readonly title = input<string>('');
  readonly subtitle = input<string>('');
  readonly loading = input<boolean>(false);
  readonly elevated = input<boolean>(false);
  readonly outlined = input<boolean>(false);
  readonly variant = input<'default' | 'compact' | 'spacious'>('default');
  readonly actionsAlign = input<'start' | 'end'>('end');
  readonly customClass = input<string>('');

  hasActions(): boolean {
    return true;
  }

  getCardClasses(): string {
    const classes: string[] = [];

    if (this.elevated()) {
      classes.push('elevated');
    }

    if (this.outlined()) {
      classes.push('outlined');
    }

    if (this.variant() !== 'default') {
      classes.push(this.variant());
    }

    if (this.customClass()) {
      classes.push(this.customClass());
    }

    return classes.join(' ');
  }
}
