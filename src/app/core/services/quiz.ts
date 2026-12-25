import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Question } from '../../models/question.model';

@Injectable({ providedIn: 'root' })
export class QuizService {
    private http = inject(HttpClient);
    questions = signal<Question[]>([]);
    quizQuestions = signal<Question[]>([]);
    currentIndex = signal(0);
    answers = signal<Record<number, number>>({});
    isFinished = signal(false);
    loadError = signal<string | null>(null);
    
    topics = computed(() => { return [...new Set(this.questions().map(question => question.topic))]; });
    currentQuestion = computed(() => { return this.quizQuestions()[this.currentIndex()] ?? null; });
    totalQuestions = computed(() => this.quizQuestions().length);
    answeredCount = computed(() => { return Object.keys(this.answers()).length; });
    
    progress = computed(() => {
        const total = this.totalQuestions();
        if (total === 0) return 0;
        return Math.round((this.currentIndex() + 1) / total * 100);
    });
    
    score = computed(() => { return this.quizQuestions().filter(question => { return this.answers()[question.id] === question.correctAnswer; }).length; });
    errors = computed(() => { return this.answeredCount() - this.score(); });
    percentage = computed(() => {
        const total = this.answeredCount();
        if (total === 0) return 0;
        return Math.round((this.score() / total) * 100);
    });

    wrongAnswers = computed(() => {
        return this.quizQuestions().filter(question => {
            const answer = this.answers()[question.id];
            return answer !== undefined && answer !== question.correctAnswer;
        });
    });

    loadQuestions(): void {
        this.loadError.set(null);
        this.http.get<Question[]>('/assets/data/questions.json').subscribe({ next: (data) => { this.questions.set(data); },
            error: () => { this.loadError.set('No se han podido cargar las preguntas.'); }
        });
    }

    startQuiz(topic: string, numberOfQuestions: number): void {
        const filteredQuestions = this.questions().filter(question => question.topic === topic);
        const shuffledQuestions = [...filteredQuestions].sort(() => Math.random() - 0.5);
        const selectedQuestions = shuffledQuestions.slice(0, numberOfQuestions);
        this.quizQuestions.set(selectedQuestions);
        this.currentIndex.set(0);
        this.answers.set({});
        this.isFinished.set(false);
    }

    answerQuestion(optionIndex: number): void {
        const question = this.currentQuestion();
        if (!question || this.isFinished()) return;
        if (this.answers()[question.id] !== undefined) return;
        this.answers.update(currentAnswers => ({ ...currentAnswers, [question.id]: optionIndex }));
    }

    nextQuestion(): void {
        if (this.currentIndex() < this.totalQuestions() - 1) this.currentIndex.update(index => index + 1);
        else this.finishQuiz();
    }

    finishQuiz(): void { this.isFinished.set(true); }

    resetQuiz(): void {
        this.quizQuestions.set([]);
        this.currentIndex.set(0);
        this.answers.set({});
        this.isFinished.set(false);
    }
}
