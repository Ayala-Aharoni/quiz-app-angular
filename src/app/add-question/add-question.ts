import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { QuestionService } from '../Shared/question-service-api.js';
import { Question } from '../Shared/question'; // ייבוא המחלקה שלך
// בתוך ה-imports של הקומפוננטה

// אלו השורות שחסרות כנראה:
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card'; // להוסיף את השורה הזו

@Component({
  selector: 'app-add-question',
  standalone: true,

  imports: [
    FormsModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    MatSelectModule,
    MatCardModule
  ],
  
  templateUrl: './add-question.html',
  styleUrl: './add-question.css'
})
export class AddQuestionComponent {
  private readonly questionSvc = inject(QuestionService);

  newQuestion = new Question('', ['', ''], 0);

  save() {
    // אנחנו יוצרים אובייקט חדש למשלוח, בלי ה-id
    const dataToPost = {
      question: this.newQuestion.question,
      answers: this.newQuestion.answers,
      correctAnswer: this.newQuestion.correctAnswer
    };
  
    this.questionSvc.addQuestion(dataToPost as any);
  
    this.newQuestion = new Question('', ['', ''], 0);
  }
  }
