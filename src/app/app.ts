import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { QuestionList } from './question-list/question-list';
import { AddQuestionComponent } from './add-question/add-question';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,QuestionList,AddQuestionComponent],  
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
