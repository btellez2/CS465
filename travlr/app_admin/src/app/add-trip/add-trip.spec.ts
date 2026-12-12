import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterModule, provideRouter } from '@angular/router';
import { AddTrip } from './add-trip';
import { TripData } from '../services/trip-data';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('AddTrip', () => {

  const mockService = {
    addTrip: vi.fn((trip) => of(trip))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddTrip],
      imports: [FormsModule, RouterModule],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: mockService }
      ]
    }).compileComponents();
  });

  it('should create the add trip form', async () => {
    const fixture = TestBed.createComponent(AddTrip);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance).toBeTruthy();
    expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
  });

  it('should submit a mock trip', () => {
    const fixture = TestBed.createComponent(AddTrip);
    const component = fixture.componentInstance;

    component.trip.code = 'MOCK001';
    component.trip.name = 'Mock Reef';

    component.addTrip();

    expect(mockService.addTrip)
      .toHaveBeenCalledWith(component.trip);
  });

});
