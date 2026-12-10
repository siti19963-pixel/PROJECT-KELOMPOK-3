import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { PrestasiKeunggulanComponent } from './prestasi-keunggulan.component';

describe('PrestasiKeunggulanComponent', () => {
  let component: PrestasiKeunggulanComponent;
  let fixture: ComponentFixture<PrestasiKeunggulanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestasiKeunggulanComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(PrestasiKeunggulanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});