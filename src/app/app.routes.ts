import { Routes } from '@angular/router';
import { FilmListComponent } from './components/film-list/film-list.component';
import { AddFilmComponent } from './components/add-film/add-film.component';
import { EditFilmComponent } from './components/edit-film/edit-film.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'films', component: FilmListComponent },
  { path: 'lfilms', component: FilmListComponent },
  { path: 'add-Films', component: AddFilmComponent },
  { path: 'edit-film/:id', component: EditFilmComponent }
];
