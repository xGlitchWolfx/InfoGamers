import { Component } from '@angular/core';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonMenuButton,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { locationOutline, peopleOutline, trophyOutline } from 'ionicons/icons';
import { SurveyDataService } from '../core/survey-data.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonMenuButton,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab1Page {
  constructor(public data: SurveyDataService) {
    addIcons({ locationOutline, peopleOutline, trophyOutline });
  }
}
