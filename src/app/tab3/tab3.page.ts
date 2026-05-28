import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonMenuButton,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cameraOutline, locationOutline, saveOutline, searchOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonMenuButton,
    IonSelect,
    IonSelectOption,
    IonTextarea,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab3Page {
  roles = ['Estudiante', 'Docente', 'Administrativo', 'Visitante'];
  ageRanges = ['Menos de 18', '18-22', '23-29', '30-40', '40+'];
  platforms = ['Movil', 'Consola', 'PC', 'Navegador'];
  genres = ['Accion', 'Aventura', 'Deportes', 'Estrategia', 'RPG', 'Terror', 'Simulacion', 'Otro'];

  constructor() {
    addIcons({ cameraOutline, locationOutline, saveOutline, searchOutline });
  }
}
