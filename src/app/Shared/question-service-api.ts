import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Question } from './question';

@Injectable({
  providedIn: 'root',
})
export class QuestionService {
  private readonly http = inject(HttpClient);
  private readonly baseURL = 'https://adi-teacher-api.onrender.com/quizzes?user=ayala';

 
  private _questionsList = signal<Question[]>([]);

  public readonly questions = this._questionsList.asReadonly();

  constructor() {
    this.refreshQuestions();
  }

  private refreshQuestions() {
    this.http.get<Question[]>(this.baseURL).subscribe({
      next: (data) => {
        this._questionsList.set(data);
      },
      error: (err) => console.error('שגיאה בטעינת השאלות:', err)
    });
  }

  addQuestion(newQuestion: Question) {
    this.http.post<Question>(this.baseURL, newQuestion).subscribe({
      next: (addedQuestion) => {
        this._questionsList.update(current => [...current, addedQuestion]);
      },
      error: (err) => alert("שגיאה בהוספת השאלה")
    });
  }
}