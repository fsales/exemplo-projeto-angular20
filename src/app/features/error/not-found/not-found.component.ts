import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { CardComponent } from '../../../shared/components/card/card.component';

/**
 * Componente para página 404 - Não encontrado
 */
@Component({
  selector: 'app-not-found',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    MatButtonModule,
    MatIconModule,
    RouterModule,
    CardComponent
  ],
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {
  /**
   * Navega para a página anterior
   */
  goBack(): void {
    if (typeof window !== 'undefined') {
      window.history.back();
    }
  }
}
