import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonRouterOutlet,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  barChartOutline,
  gameControllerOutline,
  logOutOutline,
  personCircleOutline,
  radioButtonOn,
  readerOutline,
} from 'ionicons/icons';
import { SessionService } from './core/session.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonContent,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonMenu,
    IonMenuToggle,
    IonRouterOutlet,
  ],
})
export class AppComponent {
  constructor(public session: SessionService) {
    addIcons({
      barChartOutline,
      gameControllerOutline,
      logOutOutline,
      personCircleOutline,
      radioButtonOn,
      readerOutline,
    });
  }
}
