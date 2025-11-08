import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priorityColor',
  standalone: true
})
export class PriorityColorPipe implements PipeTransform {
  transform(priority?: string): string {
    const p = (priority || '').toLowerCase();
    switch (p) {
      case 'haute':
      case 'high':
        return 'text-red-500';
      case 'moyenne':
      case 'medium':
        return 'text-yellow-500';
      case 'basse':
      case 'low':
        return 'text-green-500';
      default:
        return 'text-gray-700';
    }
  }
}
