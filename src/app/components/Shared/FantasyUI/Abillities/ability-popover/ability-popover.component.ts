import { Component, ElementRef, HostListener, inject, Input, Output, EventEmitter } from '@angular/core';
import { Ability, AbilityVariant } from 'src/app/Models/role-models';
import { RustyFrameComponent } from '../../Frames/rusty-frame/rusty-frame.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ability-popover',
  templateUrl: './ability-popover.component.html',
  styleUrls: ['./ability-popover.component.scss'],
  imports: [RustyFrameComponent, CommonModule]
})
export class AbilityPopoverComponent {
  @Input() ability?: Ability | AbilityVariant;
  @Input() show: boolean = false;
  @Output() showChange = new EventEmitter<boolean>();

  elementRef: ElementRef = inject(ElementRef);

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside && this.show) {
      this.showChange.emit(false);
    }
  }
}

