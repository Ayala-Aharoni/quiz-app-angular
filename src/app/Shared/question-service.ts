import { Injectable } from '@angular/core';
import { Question } from './question';

@Injectable({
  providedIn: 'root',
})
export class QuestionService {

  private _questions: Question[] = [
    new Question('מה השפה של Angular?', ['Java', 'C#', 'TypeScript', 'Python'], 2),
    new Question('כמה זה 2+2?', ['3', '4', '5', '6'], 1),
  ];

  // לקבל את כל השאלות
  get questions(): Question[] {
    return this._questions;
  }

  // להוסיף שאלה
  addQuestion(q: Question): Question {
    q.id = Math.floor(Math.random() * 100000);
    this._questions.push(q);
    return q;
  }
}