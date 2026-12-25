export interface Question {
    id: number;
    topic: string;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}
