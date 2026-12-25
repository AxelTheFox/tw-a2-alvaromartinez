import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    { path: 'quiz', loadComponent: () => import('./pages/quiz/quiz').then(m => m.Quiz) },
    { path: 'results', loadComponent: () => import('./pages/results/results').then(m => m.Results) },
    { path: '**', redirectTo: 'home' }
];
