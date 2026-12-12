import { TestBed } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { RouterModule, provideRouter } from '@angular/router';
import { TripList } from './trip-list';
import { TripCard } from '../trip-card/trip-card';
import { TripData } from '../services/trip-data';
import { of } from 'rxjs';

describe('TripList', () => {

  const mockTrips = [
    {
      code: 'MOCK001',
      name: 'Mock Reef',
      length: '5 days',
      start: '2027-09-15',
      resort: 'Mock Resort',
      perPerson: '$900',
      image: 'reef1.jpg',
      description: 'Mock trip for testing.'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TripList, TripCard],
      imports: [CommonModule, RouterModule],
      providers: [
        provideRouter([]),
        {
          provide: TripData,
          useValue: {
            getTrips: () => of(mockTrips),
            deleteTrip: () => of({})
          }
        }
      ]
    }).compileComponents();
  });

  it('should retrieve and display mock trips', async () => {
    const fixture = TestBed.createComponent(TripList);

    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.trips.length).toBe(1);

    expect(fixture.nativeElement.textContent)
      .toContain('Mock Reef');
  });

});
