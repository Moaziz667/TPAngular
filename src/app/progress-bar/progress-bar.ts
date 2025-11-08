import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './progress-bar.html',
  styleUrls: ['./progress-bar.css']
})
export class ProgressBar {
  @Input() progress: number = 0;

  getColor(): 'low' | 'medium' | 'high' {
    if (this.progress < 30) return 'low';
    if (this.progress < 70) return 'medium';
    return 'high';
  }
}
