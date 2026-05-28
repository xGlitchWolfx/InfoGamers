import { Injectable } from '@angular/core';

export interface GameResult {
  title: string;
  genre: string;
  platform: string;
  rating: number;
  image: string;
  description: string;
}

export interface SurveyRecord {
  alias: string;
  game: string;
  place: string;
  ageRange: string;
  genre: string;
  platform: string;
  comment: string;
  date: string;
  image: string;
}

@Injectable({ providedIn: 'root' })
export class SurveyDataService {
  readonly records: SurveyRecord[] = [
    {
      alias: 'Nico',
      game: 'Valorant',
      place: 'Laboratorio 3',
      ageRange: '18-22',
      genre: 'Accion',
      platform: 'PC',
      comment: 'Lo juega con su equipo despues de clases.',
      date: 'Hoy, 10:24',
      image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=700&q=80',
    },
    {
      alias: 'Majo',
      game: 'Genshin Impact',
      place: 'Cafeteria',
      ageRange: '18-22',
      genre: 'RPG',
      platform: 'Movil',
      comment: 'Le gusta por la exploracion y personajes.',
      date: 'Hoy, 11:05',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80',
    },
    {
      alias: 'Profe A.',
      game: 'FIFA',
      place: 'Biblioteca',
      ageRange: '30-40',
      genre: 'Deportes',
      platform: 'Consola',
      comment: 'Partidas rapidas de fin de semana.',
      date: 'Hoy, 12:16',
      image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=700&q=80',
    },
  ];

  readonly games: GameResult[] = [
    {
      title: 'Valorant',
      genre: 'Accion',
      platform: 'PC',
      rating: 4.1,
      image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=700&q=80',
      description: 'Shooter tactico competitivo con agentes y partidas por rondas.',
    },
    {
      title: 'Genshin Impact',
      genre: 'RPG',
      platform: 'Movil / PC / Consola',
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=700&q=80',
      description: 'RPG de mundo abierto con exploracion, personajes y misiones.',
    },
    {
      title: 'Minecraft',
      genre: 'Simulacion',
      platform: 'Multiplataforma',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1605901309584-818e25960a8f?auto=format&fit=crop&w=700&q=80',
      description: 'Construccion, supervivencia y creatividad en mundos generados.',
    },
    {
      title: 'Fortnite',
      genre: 'Accion',
      platform: 'Multiplataforma',
      rating: 4.0,
      image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?auto=format&fit=crop&w=700&q=80',
      description: 'Battle royale con eventos, construccion y temporadas tematicas.',
    },
  ];
}
