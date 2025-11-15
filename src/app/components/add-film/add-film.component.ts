import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FilmService } from '../../services/film.service';

@Component({
  selector: 'app-add-film',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-film.component.html',
  styleUrls: ['./add-film.component.css']
})
export class AddFilmComponent {
  filmForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private filmService: FilmService,
    private router: Router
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

  onSubmit(): void {
    if (this.filmForm.valid) {
      this.loading = true;
      const filmData = this.filmForm.value;
      
      this.filmService.addFilm(filmData).subscribe({
        next: () => {
          this.router.navigate(['/films']);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout du film:', error);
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
