import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe para destacar texto em resultados de busca
 */
@Pipe({
  name: 'highlight'
})
export class HighlightPipe implements PipeTransform {
  transform(text: string, search: string): string {
    if (!search || !text) {
      return text;
    }

    const searchRegex = new RegExp(search, 'gi');
    return text.replace(searchRegex, '<mark>$&</mark>');
  }
}

/**
 * Pipe para truncar texto com ellipsis
 */
@Pipe({
  name: 'truncate'
})
export class TruncatePipe implements PipeTransform {
  transform(text: string, length: number = 100, ellipsis: string = '...'): string {
    if (!text || text.length <= length) {
      return text;
    }

    return text.substring(0, length) + ellipsis;
  }
}

/**
 * Pipe para formatar tempo relativo (ex: "há 2 minutos")
 */
@Pipe({
  name: 'timeAgo'
})
export class TimeAgoPipe implements PipeTransform {
  transform(date: Date | string | number): string {
    if (!date) return '';

    const now = new Date();
    const past = new Date(date);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    const intervals = {
      ano: 31536000,
      mês: 2592000,
      semana: 604800,
      dia: 86400,
      hora: 3600,
      minuto: 60
    };

    for (const [unit, seconds] of Object.entries(intervals)) {
      const interval = Math.floor(diffInSeconds / seconds);
      if (interval >= 1) {
        return `há ${interval} ${unit}${interval !== 1 ? 's' : ''}`;
      }
    }

    return 'agora mesmo';
  }
}

/**
 * Array com todos os pipes para facilitar importação
 */
export const SHARED_PIPES = [
  HighlightPipe,
  TruncatePipe,
  TimeAgoPipe
];
