import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterModule, provideRouter } from '@angular/router';
import { TripCard } from './trip-card';
import { TripData } from '../services/trip-data';
import { of } from 'rxjs';

describe('TripCard', () => {

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TripCard],
      imports: [CommonModule, RouterModule],
      providers: [
        provideRouter([]),
        {
          provide: TripData,
          useValue: {
            deleteTrip: () => of({})
          }
        }
      ]
    }).compileComponents();
  });

  it('should display mock trip information', () => {
    const fixture = TestBed.createComponent(TripCard);

    fixture.componentInstance.trip = {
      code: 'MOCK001',
      name: 'Mock Reef',
      length: '5 days',
      start: '2027-09-15',
      resort: 'Mock Resort',
      perPerson: '$900',
      image: 'reef1.jpg',
      description: 'Mock trip for testing.'
    };

    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.nativeElement.textContent)
      .toContain('Mock Reef');
    expect(fixture.nativeElement.textContent)
      .toContain('MOCK001');
  });

});
