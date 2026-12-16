import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DOM } from './dom';

describe('DOM', () => {
  let component: DOM;
  let fixture: ComponentFixture<DOM>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DOM],
    }).compileComponents();

    fixture = TestBed.createComponent(DOM);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
