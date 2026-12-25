import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home implements OnInit {
  readonly quizService = inject(QuizService);
  private router = inject(Router);

  selectedTopic = signal('Redes');
  selectedCount = signal(5);

  availableQuestions = computed(() => { return this.quizService.questions().filter(question => question.topic === this.selectedTopic()).length; });

  questionOptions = computed(() => {
    const total = this.availableQuestions();
    if (total === 0) return [];
    const options = [5, 10, 15, 20].filter(number => number <= total);
    return options.length > 0 ? options : [total];
  });

  ngOnInit(): void { this.quizService.loadQuestions(); }

  onTopicChange(event: Event): void {
    const topic = (event.target as HTMLSelectElement).value;
    this.selectedTopic.set(topic);
    this.selectedCount.set(Math.min(5, this.availableQuestions()));
  }

  onCountChange(event: Event): void {
    const count = Number((event.target as HTMLSelectElement).value);
    this.selectedCount.set(count);
  }

  startQuiz(): void {
    if (this.availableQuestions() === 0) return;
    this.quizService.startQuiz(this.selectedTopic(), this.selectedCount());
    this.router.navigate(['/quiz']);
  }
}
