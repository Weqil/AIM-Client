import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./Pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'message/:id',
    loadComponent: () =>
      import('./view-message/view-message.page').then((m) => m.ViewMessagePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'characters',
    loadComponent: () => import('./Pages/characters/characters.page').then( m => m.CharactersPage)
  },
  {
    path: 'create-character',
    loadComponent: () => import('./Pages/characters/create-character/create-character.page').then( m => m.CreateCharacterPage)
  },
];

