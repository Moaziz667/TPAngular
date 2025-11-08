import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskList } from '../task-list/task-list';
import { CommonModule } from '@angular/common';
import { ProjectDetail } from '../../project-detail/project-detail';
@Component({
  selector: 'app-project-list',
  imports: [TaskList, CommonModule, ProjectDetail, FormsModule],
  templateUrl: './project-list.html',
  standalone: true,
  styleUrls: ['./project-list.css']
})
export class ProjectList {
  @Input() projects: any[] = [];
  @Output() edit = new EventEmitter<any>();
  selectedProject = null;
  searchTerm = '';

  get filteredProjects() {
    const term = this.searchTerm?.trim().toLowerCase();
    if (!term) return this.projects;
    return this.projects.filter((p: any) => {
      const name = (p.name || '').toLowerCase();
      const desc = (p.description || '').toLowerCase();
      return name.includes(term) || desc.includes(term);
    });
  }

  onSelectProject(project : any) {
    this.selectedProject = project; 
  }

  onEditProject(project: any) {
    this.edit.emit(project);
  }

  getProgress(project: any): number {
    const total = project.tasks.length;
    const done = project.tasks.filter((t: any) => t.status === 'Terminé').length;
    return Math.round((done / total) * 100);
  }
}
