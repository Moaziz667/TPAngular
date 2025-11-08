import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-item-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-item-actions.html',
  styleUrls: ['./task-item-actions.css']
})
export class TaskItemActions {
  @Input() task: any;
  @Output() edit = new EventEmitter<any>();
  @Output() toggleStatus = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  onEdit() { this.edit.emit(this.task); }
  onToggle() { this.toggleStatus.emit(this.task); }
  onDelete() { this.delete.emit(this.task); }
}
