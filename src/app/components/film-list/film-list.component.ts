import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Film } from '../../models/film.model';
import { FilmService } from '../../services/film.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-film-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './film-list.component.html',
  styleUrls: ['./film-list.component.css']
})
export class FilmListComponent implements OnInit {
  films: Film[] = [];
  loading = true;

  constructor(private filmService: FilmService, public authService: AuthService) { }

  ngOnInit(): void {
    this.loadFilms();
  }

  loadFilms(): void {
    this.loading = true;
    this.filmService.getFilms().subscribe({
      next: (films) => {
        this.films = films;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des films:', error);
        this.loading = false;
      }
    });
  }

  deleteFilm(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce film ?')) {
      this.filmService.deleteFilm(id).subscribe({
        next: () => {
          this.loadFilms();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  trackByFilmId(index: number, film: Film): number {
    return film.id || index;
  }
}
