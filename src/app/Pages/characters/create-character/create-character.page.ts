import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonBackButton, IonButton, IonButtons} from '@ionic/angular/standalone';
import { CharactersFormComponent } from '../characters-form/characters-form.component';
@Component({
  selector: 'app-create-character',
  templateUrl: './create-character.page.html',
  styleUrls: ['./create-character.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule,
    FormsModule, IonBackButton, IonBackButton,IonButton,IonButtons,CharactersFormComponent]
})
export class CreateCharacterPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
