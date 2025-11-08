import { Component, Output, EventEmitter, ViewChild, ElementRef } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

/**
 * Simplified, robust Add Project modal.
 * - Keeps a small `model` object representing the project being built.
 * - Tasks are added to model.tasks via addTask(), with simple validation.
 * - onSubmit() emits the project and resets the internal state.
 */
@Component({
  selector: 'app-app-project',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app-project.html',
  styleUrls: ['./app-project.css']
})
export class AppProject {
  @Output() close = new EventEmitter<void>();
  @Output() add = new EventEmitter<any>();

  @ViewChild('projectForm') projectForm!: NgForm;

  model: {
    name: string;
    description: string;
    status: string;
    tasks: Array<{ title: string; priority: string; status: string }>;
  } = this.emptyModel();

  newTaskTitle = '';
  newTaskPriority = 'Moyenne';
  newTaskStatus = 'En attente';

  private static generateEmptyModel() {
    return {
      name: '',
      description: '',
      status: '',
      tasks: [] as Array<{ title: string; priority: string; status: string }>
    };
  }

  emptyModel() {
    return AppProject.generateEmptyModel();
  }

  addTask() {
    const title = (this.newTaskTitle || '').trim();
    if (!title) return;
    this.model.tasks.push({ title, priority: this.newTaskPriority, status: this.newTaskStatus });
    this.newTaskTitle = '';
    this.newTaskPriority = 'Moyenne';
    this.newTaskStatus = 'En attente';
  }

  removeTask(index: number) {
    this.model.tasks.splice(index, 1);
  }

  onSubmit() {
    // guard: ensure required fields
    if (!this.model.name || this.model.name.trim().length < 4) return;
    if (!this.model.description) return;
    if (!this.model.status) return;
    if (!this.model.tasks || this.model.tasks.length === 0) return;

    // Emit a shallow clone so the parent has its own reference
    const toEmit = { ...this.model, tasks: [...this.model.tasks] };
    this.add.emit(toEmit);
    this.resetAndClose();
  }

  resetAndClose() {
    this.model = this.emptyModel();
    this.newTaskTitle = '';
    this.newTaskPriority = 'Moyenne';
    this.newTaskStatus = 'En attente';
    // reset form state if available
    try {
      this.projectForm?.resetForm();
    } catch (_e) {
      // ignore if form ref isn't ready
    }
    this.close.emit();
  }

  cancel() {
    this.resetAndClose();
  }

  isSubmitDisabled(): boolean {
    const formValid = !!this.projectForm?.form?.valid;
    const nameOk = ((this.model.name || '').trim().length >= 4);
    const hasTasks = (this.model.tasks && this.model.tasks.length > 0);
    return !formValid || !nameOk || !hasTasks;
  }
}
