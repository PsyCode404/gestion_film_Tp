import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { FilmService } from '../../services/film.service';
import { Film } from '../../models/film.model';

@Component({
  selector: 'app-edit-film',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-film.component.html',
  styleUrls: ['./edit-film.component.css']
})
export class EditFilmComponent implements OnInit {
  filmForm: FormGroup;
  loading = false;
  filmId: number = 0;

  constructor(
    private fb: FormBuilder,
    private filmService: FilmService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.filmForm = this.fb.group({
      titre: ['', [Validators.required, Validators.minLength(2)]],
      realisateur: ['', [Validators.required, Validators.minLength(2)]],
      annee: ['', [Validators.required, Validators.min(1900), Validators.max(new Date().getFullYear())]],
      genre: ['', Validators.required],
      duree: ['', [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      note: ['', [Validators.min(0), Validators.max(10)]]
    });
  }

  ngOnInit(): void {
    this.filmId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadFilm();
  }

  loadFilm(): void {
    this.loading = true;
    this.filmService.getFilm(this.filmId).subscribe({
      next: (film: Film) => {
        this.filmForm.patchValue(film);
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du film:', error);
        this.loading = false;
        this.router.navigate(['/films']);
      }
    });
  }

  onSubmit(): void {
    if (this.filmForm.valid) {
      this.loading = true;
      const filmData = this.filmForm.value;
      
      this.filmService.updateFilm(this.filmId, filmData).subscribe({
        next: () => {
          this.router.navigate(['/films']);
        },
        error: (error) => {
          console.error('Erreur lors de la modification du film:', error);
          this.loading = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.filmForm.controls).forEach(key => {
      const control = this.filmForm.get(key);
      control?.markAsTouched();
    });
  }

  onCancel(): void {
    this.router.navigate(['/films']);
  }
}
