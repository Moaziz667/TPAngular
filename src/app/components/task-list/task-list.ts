import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFilter } from '../task-filter/task-filter';
import { TaskItemActions } from '../task-item-actions/task-item-actions';
import { HighlightStatusDirective } from '../../directives/highlight-status.directive';
import { PriorityColorPipe } from '../../pipes/priority-color.pipe';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, TaskFilter, TaskItemActions, HighlightStatusDirective, PriorityColorPipe],
  templateUrl: './task-list.html',
  standalone: true,
  styleUrls: ['./task-list.css']
})
export class TaskList {
  @Input() tasks: any[] = [];

  filters: any = {};

  get filteredTasks(): any[] {
    if (!this.tasks) return [];
    return this.tasks.filter(t => {
      if (this.filters.status && t.status !== this.filters.status) return false;
      if (this.filters.priority && t.priority !== this.filters.priority) return false;
      return true;
    });
  }

  onFilterChange(filters: any) {
    this.filters = filters || {};
  }

  onEdit(task: any) {
    const newTitle = prompt('Edit task title', task.title);
    if (newTitle !== null) task.title = newTitle;
  }

  onToggleStatus(task: any) {
    const map: any = { 'En attente': 'En cours', 'En cours': 'Terminé', 'Terminé': 'En attente' };
    task.status = map[task.status] ?? 'En attente';
  }

  onDelete(task: any) {
    const idx = (this.tasks || []).indexOf(task);
    if (idx > -1 && confirm('Delete task?')) this.tasks.splice(idx, 1);
  }

  trackByTask(index: number, task: any) {
    return task?.id ?? task?.title ?? index;
  }
  getBorderColor(status: string): string {
  switch (status) {
    case 'En attente': return '#FACC15'; 
    case 'En cours': return '#3B82F6';   
    case 'Terminé': return '#22C55E';    
    default: return 'transparent';
  }
}


}
