import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  RouterModule,
  provideRouter,
  convertToParamMap
} from '@angular/router';
import { EditTrip } from './edit-trip';
import { TripData } from '../services/trip-data';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('EditTrip', () => {

  const mockTrip = {
    code: 'MOCK001',
    name: 'Mock Reef',
    length: '5 days',
    start: '2027-09-15T00:00:00.000Z',
    resort: 'Mock Resort',
    perPerson: '$900',
    image: 'reef1.jpg',
    description: 'Mock trip for testing.'
  };

  const mockService = {
    getTrip: vi.fn(() => of({ ...mockTrip })),
    updateTrip: vi.fn((code, trip) => of(trip))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditTrip],
      imports: [FormsModule, RouterModule],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: mockService },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({
                code: 'MOCK001'
              })
            }
          }
        }
      ]
    }).compileComponents();
  });

  it('should load an existing mock trip', async () => {
    const fixture = TestBed.createComponent(EditTrip);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.trip.name)
      .toBe('Mock Reef');

    expect(fixture.componentInstance.loaded).toBe(true);
  });

  it('should update a mock trip', async () => {
    const fixture = TestBed.createComponent(EditTrip);
    fixture.detectChanges();
    await fixture.whenStable();

    const component = fixture.componentInstance;

    component.trip.length = '10 days';
    component.updateTrip();

    expect(mockService.updateTrip)
      .toHaveBeenCalledWith('MOCK001', component.trip);
  });

});
