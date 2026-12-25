import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz';
import { Quiz } from '../quiz/quiz';

@Component({
  imports: [],
  selector: 'app-results',
  styleUrl: './results.css',
  templateUrl: './results.html',
})

export class Results {
  readonly quizService = inject(QuizService);
  private router = inject(Router);
  goHome(): void {
    this.quizService.resetQuiz();
    this.router.navigate(['/home']);
  }

  formatDate(date: string): string { return new Date(date).toLocaleString('es-ES'); }
}
