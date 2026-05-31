import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Role } from 'src/app/Models/role-models';
import { RoleSectionComponent } from '../role-section/role-section.component';
import { IonModal, IonContent, IonToolbar, IonTitle, IonButtons, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-select-roles',
  templateUrl: './select-roles.component.html',
  styleUrls: ['./select-roles.component.scss'],
  imports: [RoleSectionComponent, IonModal, IonContent, IonToolbar, IonTitle, IonButtons, IonButton]
})
export class SelectRolesComponent  implements OnInit {
  @Input() roles: Role[] = [];
  @Input() selectedRole?:Role
  @Output() selectRole = new EventEmitter<Role>();
  constructor() { }


  ngOnInit() {}


}
