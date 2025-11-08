import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProgressBar } from '../progress-bar/progress-bar';

@Component({
  selector: 'app-project-detail',
  imports: [CommonModule, ProgressBar],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css'
})
export class ProjectDetail {
  @Input() project?: any;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }

  getProgress(project?: any): number {
    if (!project || !project.tasks || project.tasks.length === 0) return 0;
    const total = project.tasks.length;
    const done = project.tasks.filter((t: any) => t.status === 'Terminé').length;
    return Math.round((done / total) * 100);
  }
}
