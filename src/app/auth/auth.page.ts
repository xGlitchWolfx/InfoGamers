import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { gameControllerOutline, lockClosedOutline, mailOutline, personOutline } from 'ionicons/icons';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.page.html',
  styleUrls: ['./auth.page.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonContent,
    IonIcon,
    IonInput,
  ],
})
export class AuthPage {
  mode: 'login' | 'register' = 'login';
  splashDone = false;

  constructor(private router: Router) {
    addIcons({ gameControllerOutline, lockClosedOutline, mailOutline, personOutline });
    window.setTimeout(() => {
      this.splashDone = true;
    }, 3000);
  }

  setMode(mode: 'login' | 'register'): void {
    this.mode = mode;
  }

  continueWithoutFirebase(): void {
    this.router.navigateByUrl('/app/stats');
  }
}
