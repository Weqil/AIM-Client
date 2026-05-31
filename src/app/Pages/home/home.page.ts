
import { Component, Inject, inject } from '@angular/core';
import { RefresherCustomEvent, IonHeader, IonToolbar, IonTitle, IonContent, IonRefresher, IonRefresherContent, IonList } from '@ionic/angular/standalone';
import { MessageComponent } from '../../message/message.component';
import { IonButton, IonButtons } from '@ionic/angular/standalone';
import { DataService, Message } from '../../services/data.service';
import { IonIcon } from '@ionic/angular/standalone';
import {NavController} from '@ionic/angular/standalone';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonRefresher, IonRefresherContent, IonList, MessageComponent, IonButton, IonButtons, IonIcon],
})
export class HomePage {
  private data = inject(DataService);
  private navController: NavController = inject(NavController);
  constructor() {}
  navigateInCharactersPage(){
    this.navController.navigateForward('/characters'),{animated: true};
  }
  refresh(ev: any) {
    setTimeout(() => {
      (ev as RefresherCustomEvent).detail.complete();
    }, 3000);
  }

  getMessages(): Message[] {
    return this.data.getMessages();
  }
}
