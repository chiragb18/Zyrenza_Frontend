import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Technology } from './technology/technology';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'technology', component: Technology },
  { path: '**', redirectTo: '' }
];
