import { Component, Input, OnInit } from '@angular/core';
import { Role } from 'src/app/Models/role-models';
import { SimpleChanges } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-role-section',
  templateUrl: './role-section.component.html',
  styleUrls: ['./role-section.component.scss'],
  imports: [NgClass]
})
export class RoleSectionComponent  implements OnInit {
  @Input() role!: Role;
  @Input() selected:boolean = false
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['role']) {
      console.log(this.role);
    }
  }
  constructor() { }

  ngOnInit() {}

}
