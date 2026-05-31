import { Component, ElementRef, EventEmitter, HostListener, inject, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ability, AbilityVariant } from 'src/app/Models/role-models';
import { CommonModule } from '@angular/common';
import { AbilityPopoverComponent } from '../ability-popover/ability-popover.component';

@Component({
  selector: 'app-abillity-section',
  templateUrl: './abillity-section.component.html',
  styleUrls: ['./abillity-section.component.scss'],
  imports: [CommonModule, AbilityPopoverComponent]
})
export class AbillitySectionComponent  implements OnInit {
  @Input() showLine: boolean = true;
  @Input() ability?: Ability;
  @Input() canStudy: boolean = false;
  @Input() canDelete: boolean = false;
  @Output() deleteAbillity = new EventEmitter<Ability>();
  @Output() studyAbillity = new EventEmitter<Ability>();
  showPopover: boolean = false

  abillityInfo?: Ability | AbilityVariant
  elementRef  :ElementRef = inject(ElementRef);
  @ViewChild('componentRef', { static: false }) componentRef?: ElementRef;
  @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside && this.showPopover) {
      this.showPopover = false;
    }
  }

  constructor() { }

  openPopover(abillity:Ability | AbilityVariant){
    this.abillityInfo = abillity
    this.showPopover = true
  }

  studyAbility(): void {
    if (this.ability) {
      this.ability.study = true;
      this.studyAbillity.emit(this.ability);
    }
  }
  removeAbility(): void {
    if (this.ability) {
      this.ability.study = false;
      this.deleteAbillity.emit(this.ability);
    }
  }

  ngOnInit() {}

}
