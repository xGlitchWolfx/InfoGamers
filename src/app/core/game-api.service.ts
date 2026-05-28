import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { GameResult } from './survey-data.service';

interface RawgGame {
  name: string;
  background_image: string | null;
  rating: number;
  genres: Array<{ name: string }>;
  platforms?: Array<{ platform: { name: string } }>;
}

interface RawgResponse {
  results: RawgGame[];
}

@Injectable({ providedIn: 'root' })
export class GameApiService {
  private readonly apiUrl = 'https://api.rawg.io/api/games';
  private readonly steamBridgeUrl = 'https://rawg2steam.phalco.de/api/games';

  constructor(private http: HttpClient) {}

  searchGames(query: string, genreSlug?: string): Observable<GameResult[]> {
    let params = new HttpParams()
      .set('page_size', '24')
      .set('ordering', '-rating');

    if (query.trim()) {
      params = params.set('search', query.trim()).set('search_precise', 'false');
    }

    if (genreSlug) {
      params = params.set('genres', genreSlug);
    }

    if (environment.rawgApiKey) {
      params = params.set('key', environment.rawgApiKey);
    }

    return this.http.get<RawgResponse>(this.apiUrl, { params }).pipe(
      map((response) =>
        response.results.map((game) => ({
          title: game.name,
          genre: game.genres.map((genre) => genre.name).join(', ') || 'Sin genero',
          platform:
            game.platforms
              ?.slice(0, 3)
              .map((item) => item.platform.name)
              .join(' / ') || 'Multiplataforma',
          rating: game.rating,
          image:
            game.background_image ||
            'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80',
          description: 'Resultado del catalogo RAWG. La descripcion completa se agregara al detalle del juego.',
        })),
      ),
    );
  }

  searchSteamBridge(query: string): Observable<GameResult[]> {
    const params = new HttpParams().set('search', query.trim());

    return this.http.get<RawgResponse>(this.steamBridgeUrl, { params }).pipe(
      map((response) =>
        response.results.map((game) => ({
          title: game.name,
          genre: 'Steam',
          platform:
            game.platforms
              ?.map((item) => item.platform.name)
              .join(' / ') || 'Steam',
          rating: 0,
          image:
            game.background_image ||
            'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80',
          description: 'Resultado alternativo desde Steam cuando RAWG no esta disponible en la red.',
        })),
      ),
    );
  }
}
