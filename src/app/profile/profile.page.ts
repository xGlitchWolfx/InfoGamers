import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonMenuButton,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cameraOutline, logOutOutline, saveOutline } from 'ionicons/icons';
import { SessionService, UserProfile } from '../core/session.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  imports: [
    FormsModule,
    RouterLink,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonMenuButton,
    IonTextarea,
    IonTitle,
    IonToolbar,
  ],
})
export class ProfilePage {
  profile: UserProfile;

  constructor(private session: SessionService) {
    addIcons({ cameraOutline, logOutOutline, saveOutline });
    this.profile = { ...this.session.profile() };
  }

  save(): void {
    this.session.updateProfile(this.profile);
  }
}
