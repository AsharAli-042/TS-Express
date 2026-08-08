import { describe, it, expect } from 'vitest';
import { Pet } from './types';

describe('Smoke Test - Phase 1 Environment Setup', () => {
  it('should verify the testing suite works correctly', () => {
    expect(1 + 1).toBe(2);
  });

  it('should support Pet type structures', () => {
    const mockPet: Pet = {
      id: 1,
      name: 'Buddy',
      species: 'Dog',
      breed: 'Golden Retriever',
      adopted: true,
      age: 3,
      intakeDate: '2022-01-15T00:00:00.000Z',
      medicalRecord: {
        vaccinations: ['Rabies'],
        weightKg: 30,
        microchip: null,
      },
      photo: 'https://example.com/buddy.jpg',
    };

    expect(mockPet.name).toBe('Buddy');
    expect(mockPet.medicalRecord.vaccinations).toContain('Rabies');
  });
});
