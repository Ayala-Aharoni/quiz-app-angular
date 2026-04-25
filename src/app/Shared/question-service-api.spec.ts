import { TestBed } from '@angular/core/testing';

import { QuestionServiceApi } from './question-service-api';

describe('QuestionServiceApi', () => {
  let service: QuestionServiceApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuestionServiceApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
