import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-filter.html',
  styleUrls: ['./task-filter.css']
})
export class TaskFilter {
  @Input() filters: any = {};
  @Output() filterChange = new EventEmitter<any>();

  statuses = ['En attente', 'En cours', 'Terminé'];
  priorities = ['Haute', 'Moyenne', 'Basse'];

  onChange() {
    this.filterChange.emit(this.filters);
  }
}
