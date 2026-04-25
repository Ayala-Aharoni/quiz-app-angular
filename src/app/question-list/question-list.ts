import { Component, inject } from '@angular/core';
import { Question } from '../Shared/question';
import { Question as QuestionComponent } from '../question/question';
import { QuestionService } from '../Shared/question-service-api.js';

import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-question-list',
  standalone: true,
  imports: [QuestionComponent,MatDividerModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatIconModule],
  templateUrl: './question-list.html',
  styleUrl: './question-list.css',
})
export class QuestionList {
 
  public readonly questionSvc = inject(QuestionService);

  
}