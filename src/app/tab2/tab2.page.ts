import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import {
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonMenuButton,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { searchOutline, starOutline } from 'ionicons/icons';
import { GameApiService } from '../core/game-api.service';
import { GameResult, SurveyDataService } from '../core/survey-data.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    FormsModule,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonInput,
    IonMenuButton,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
  ],
})
export class Tab2Page {
  query = '';
  genre = 'Todos';
  loading = false;
  errorMessage = '';
  apiNote = 'RAWG activo. Si la red lo bloquea, usamos Steam como respaldo.';
  results: GameResult[] = [];
  readonly genres = ['Todos', 'Accion', 'Aventura', 'RPG', 'Simulacion', 'Deportes', 'Estrategia', 'Terror'];
  private readonly genreSlugs: Record<string, string> = {
    Accion: 'action',
    Aventura: 'adventure',
    RPG: 'role-playing-games-rpg',
    Simulacion: 'simulation',
    Deportes: 'sports',
    Estrategia: 'strategy',
    Terror: 'horror',
  };

  constructor(
    private data: SurveyDataService,
    private gameApi: GameApiService,
  ) {
    addIcons({ searchOutline, starOutline });
  }

  async searchGames(): Promise<void> {
    const cleanQuery = this.query.trim().toLowerCase();
    const genreSlug = this.genreSlugs[this.genre];

    if (!cleanQuery && this.genre === 'Todos') {
      this.results = [];
      this.errorMessage = '';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    try {
      this.results = await firstValueFrom(this.gameApi.searchGames(this.query, genreSlug));
      this.apiNote = 'Resultados cargados desde RAWG.';
    } catch {
      try {
        this.results = await firstValueFrom(this.gameApi.searchSteamBridge(this.query || this.genre));
        this.apiNote = 'RAWG no conecto; resultados cargados desde Steam.';
        this.errorMessage = 'RAWG parece bloqueado o sin conexion desde esta red. Use Steam como respaldo automatico.';
      } catch {
        this.results = this.localFallback(cleanQuery);
        this.errorMessage = 'No se pudo consultar RAWG ni Steam. Muestro resultados locales de respaldo.';
      }
    } finally {
      this.loading = false;
    }
  }

  private localFallback(cleanQuery: string): GameResult[] {
    return this.data.games.filter((game) => {
      const matchesQuery =
        !cleanQuery ||
        game.title.toLowerCase().includes(cleanQuery) ||
        game.genre.toLowerCase().includes(cleanQuery);
      const matchesGenre = this.genre === 'Todos' || game.genre === this.genre;

      return matchesQuery && matchesGenre;
    });
  }
}
