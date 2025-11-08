import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FootBar } from './foot-bar';

describe('FootBar', () => {
  let component: FootBar;
  let fixture: ComponentFixture<FootBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FootBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FootBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
