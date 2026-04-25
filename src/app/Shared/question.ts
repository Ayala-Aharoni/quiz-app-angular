export class Question {
    id: number;
    question: string;
    answers: string[];
    correctAnswer: number;
  
    constructor(
      question: string,
      answers: string[],
      correctAnswer: number,
      id?: number
    ) {
      this.id = id ?? Math.floor(Math.random() * 100000);
      this.question = question;
      this.answers = answers;
      this.correctAnswer = correctAnswer;
    }
  
   
    isCorrect(answer: string): boolean {
      return this.answers[this.correctAnswer] === answer;
    }
  }