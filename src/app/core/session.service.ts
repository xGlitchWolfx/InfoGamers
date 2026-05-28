import { Injectable, signal } from '@angular/core';

export interface UserProfile {
  nickname: string;
  age: number;
  bio: string;
  avatar: string;
  role: 'admin' | 'user';
}

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly profileState = signal<UserProfile>({
    nickname: 'Admin Gamer',
    age: 21,
    bio: 'Explorando la cultura gamer del campus politecnico.',
    avatar: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=320&q=80',
    role: 'admin',
  });

  profile = this.profileState.asReadonly();

  isAdmin(): boolean {
    return this.profileState().role === 'admin';
  }

  updateProfile(profile: UserProfile): void {
    this.profileState.set(profile);
  }
}
