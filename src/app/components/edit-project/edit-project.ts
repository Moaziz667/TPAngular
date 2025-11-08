import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-edit-project',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-project.html',
  styleUrls: ['./edit-project.css']
})
export class EditProject {
  @Input() project: any | null = null; // expects a shallow copy from parent
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  @ViewChild('editForm') editForm!: NgForm;

  onSave() {
    // basic guard: form valid and name length
    if (!this.editForm?.form?.valid) return;
    if (!this.project || (this.project.name || '').trim().length < 4) return;
    this.save.emit(this.project);
  }

  onCancel() {
    this.cancel.emit();
  }
}
