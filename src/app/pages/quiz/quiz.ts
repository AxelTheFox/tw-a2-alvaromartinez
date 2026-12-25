import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz';

@Component({
  imports: [],
  selector: 'app-quiz',
  styleUrl: './quiz.css',
  templateUrl: './quiz.html',
})

export class Quiz implements OnInit, OnDestroy {
  readonly quizService = inject(QuizService);
  private router = inject(Router);

  timeLeft = signal(30);
  private timerId?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    if (this.quizService.totalQuestions() === 0) {
      this.router.navigate(['/home']);
      return;
    }
    this.startTimer();
  }

  startTimer(): void {
    this.timerId = setInterval(() => {
      if (this.timeLeft() > 0) this.timeLeft.update(time => time - 1);
      else this.finishQuiz();
    }, 1000);
  }

  selectAnswer(index: number): void { this.quizService.answerQuestion(index); }

  nextQuestion(): void {
    this.quizService.nextQuestion();
    if (this.quizService.isFinished()) this.router.navigate(['/results']);
  }

  finishQuiz(): void {
    this.quizService.finishQuiz();
    this.router.navigate(['/results']);
  }

  ngOnDestroy(): void {
    if (this.timerId) clearInterval(this.timerId);
  }
}
