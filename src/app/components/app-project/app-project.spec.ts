import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppProject } from './app-project';

describe('AppProject', () => {
  let component: AppProject;
  let fixture: ComponentFixture<AppProject>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppProject]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppProject);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
