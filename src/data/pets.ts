export type Pet = {
    id: number,
    name: string,
    species: string,
    breed: string,
    adopted: boolean,
    age: number,
    intakeDate: Date,
    adoptionDate?: Date,
    medicalRecord: {
        vaccinations: string[],
        weightKg: number,
        microchip: string | null
    },
    photo: string
};

export const pets:Pet[] = [
    {
        "id": 1,
        "name": "Buddy",
        "species": "Dog",
        "breed": "Golden Retriever",
        "adopted": true,
        "age": 3,
        intakeDate: new Date("2022-01-15"),
        medicalRecord: {
            vaccinations: ["Rabies", "Distemper", "Parvovirus"],
            weightKg: 30,
            microchip: null
        },
        photo: "https://example.com/images/buddy.jpg"
    },
    {
        "id": 2,
        "name": "Tina",
        "species": "Cat",
        "breed": "Unknown", // Placeholder value
        "adopted": true,
        "age": 5,
        intakeDate: new Date("2022-01-20"), // Placeholder value
        adoptionDate: new Date("2022-02-15"), // Placeholder value
        medicalRecord: {
            vaccinations: [], // Placeholder value
            weightKg: 4, // Placeholder value
            microchip: null // Placeholder value
        },
        photo: "https://example.com/images/tina.jpg" // Placeholder value
    }
]
