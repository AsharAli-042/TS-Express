export type Pet = {
    id: number;
    name: string;
    species: string;
    breed: string;
    adopted: boolean;
    age: number;
    intakeDate: string; // Stored as ISO string or Date-compatible string from JSON
    adoptionDate?: string;
    medicalRecord: {
        vaccinations: string[];
        weightKg: number;
        microchip: string | null;
    };
    photo: string;
};

export type FilterCriteria = {
    species?: string;
    adopted?: boolean | '';
    minAge?: number | '';
    maxAge?: number | '';
};
