import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonIcon,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { arrowForwardOutline, logInOutline, personAddOutline } from 'ionicons/icons';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  imports: [RouterLink, IonButton, IonContent, IonIcon],
})
export class WelcomePage {
  constructor() {
    addIcons({ arrowForwardOutline, logInOutline, personAddOutline });
  }
}
