import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ideals } from 'src/app/Models/idels-model';
import { IonModal, IonContent, IonToolbar, IonTitle, IonButtons, IonButton } from '@ionic/angular/standalone';
import { IdealSectionComponent } from '../ideal-section/ideal-section.component';
@Component({
  selector: 'app-select-ideal',
  templateUrl: './select-ideal.component.html',
  styleUrls: ['./select-ideal.component.scss'],
  imports:[IonModal, IonContent, IonToolbar, IonTitle, IonButtons, IonButton, IdealSectionComponent]
})
export class SelectIdealComponent  implements OnInit {

  constructor() { }
  @Input() ideals: Ideals[] = [];
  @Input() isOpen: boolean = false;
  @Input() titleModal: string = 'Выберите идеал';
  @Input() redText: boolean = false;
  @Output() closeModal = new EventEmitter<boolean>();
  @Output() selectIdeal = new EventEmitter<Ideals>();
  
  ngOnInit() {}

}
