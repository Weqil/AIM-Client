import { Component, Input, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent } from '@ionic/angular/standalone';
import { Ideals } from 'src/app/Models/idels-model';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-ideal-section',
  templateUrl: './ideal-section.component.html',
  styleUrls: ['./ideal-section.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, NgClass]
})
export class IdealSectionComponent  implements OnInit {

  constructor() { }
  @Input() ideal: Ideals = {
    name: '',
    description: '',
    slogan: ''
  };
  @Input() redText: boolean = false;
  ngOnInit() {}

}
