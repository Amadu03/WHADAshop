import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassicInvent } from './classic-invent';

describe('ClassicInvent', () => {
  let component: ClassicInvent;
  let fixture: ComponentFixture<ClassicInvent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassicInvent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClassicInvent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
