import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';

import { GaleriKampusComponent } from './galeri-kampus.component';

describe('GaleriKampusComponent', () => {
  let component: GaleriKampusComponent;
  let fixture: ComponentFixture<GaleriKampusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GaleriKampusComponent],
      providers: [provideNoopAnimations()],
    }).compileComponents();

    fixture = TestBed.createComponent(GaleriKampusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});