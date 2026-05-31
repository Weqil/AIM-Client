import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import { IonButtons, IonButton } from '@ionic/angular/standalone';
import { IonIcon } from '@ionic/angular/standalone';
import { IonBackButton } from '@ionic/angular/standalone';
import { NavController } from '@ionic/angular/standalone';
import { CharactersFormComponent } from './characters-form/characters-form.component';
@Component({
  selector: 'app-characters',
  templateUrl: './characters.page.html',
  styleUrls: ['./characters.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule,
    FormsModule, IonButtons, IonButton, IonIcon, IonBackButton,CharactersFormComponent]
})
export class CharactersPage implements OnInit {
  private navController: NavController = inject(NavController);
  constructor() { }

  ngOnInit() {
  }
  navigateInCreateCharacterPage(){
    this.navController.navigateForward('/create-character'),{animated: true};
  }
}
