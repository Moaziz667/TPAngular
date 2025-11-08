import { Directive, Input, HostBinding, OnChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightStatus]',
  standalone: true,
})
export class HighlightStatusDirective implements OnChanges {
  @Input('appHighlightStatus') status?: string;

  // set background color depending on status
  @HostBinding('style.backgroundColor') background?: string;

  ngOnChanges(): void {
    this.updateBackground();
  }

  private updateBackground() {
    switch (this.status) {
      case 'En attente':
        this.background = '#FEF3C7'; // light yellow
        break;
      case 'En cours':
        this.background = '#E0F2FE'; // light blue
        break;
      case 'Terminé':
        this.background = '#ECFDF5'; // light green
        break;
      default:
        this.background = 'transparent';
    }
  }
}
