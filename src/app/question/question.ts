import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Question as QuestionModel } from '../Shared/question';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-question',
  standalone: true,
  imports: [MatCardModule, MatListModule, MatIconModule, CommonModule],
  templateUrl: './question.html',
  styleUrl: './question.css',
})
export class Question {

  question = input.required<QuestionModel>();
}