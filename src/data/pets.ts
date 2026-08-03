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

export const pets: Pet[] = [
    {
      id: 1,
      name: "Buddy",
      species: "Dog",
      breed: "Golden Retriever",
      adopted: true,
      age: 3,
      intakeDate: new Date("2022-01-15"),
      medicalRecord: {
        vaccinations: ["Rabies", "Distemper", "Parvovirus"],
        weightKg: 30,
        microchip: null
      },
      photo: "https://example.com/images/buddy.jpg"
    },
    {
      id: 2,
      name: "Tina",
      species: "Cat",
      breed: "Unknown",
      adopted: true,
      age: 5,
      intakeDate: new Date("2022-01-20"),
      adoptionDate: new Date("2022-02-15"),
      medicalRecord: {
        vaccinations: [],
        weightKg: 4,
        microchip: null
      },
      photo: "https://example.com/images/tina.jpg"
    },
    {
      id: 3,
      name: "Max",
      species: "Dog",
      breed: "German Shepherd",
      adopted: false,
      age: 2,
      intakeDate: new Date("2023-04-10"),
      medicalRecord: {
        vaccinations: ["Rabies", "Bordetella"],
        weightKg: 34.5,
        microchip: "985141002341892"
      },
      photo: "https://example.com/images/max.jpg"
    },
    {
      id: 4,
      name: "Luna",
      species: "Cat",
      breed: "Siamese",
      adopted: false,
      age: 1,
      intakeDate: new Date("2023-08-01"),
      medicalRecord: {
        vaccinations: ["FVRCP", "Rabies"],
        weightKg: 3.2,
        microchip: "985141009871234"
      },
      photo: "https://example.com/images/luna.jpg"
    },
    {
      id: 5,
      name: "Barnaby",
      species: "Rabbit",
      breed: "Holland Lop",
      adopted: false,
      age: 4,
      intakeDate: new Date("2023-05-18"),
      medicalRecord: {
        vaccinations: ["RHDV2"],
        weightKg: 1.8,
        microchip: null
      },
      photo: "https://example.com/images/barnaby.jpg"
    },
    {
      id: 6,
      name: "Bella",
      species: "Dog",
      breed: "French Bulldog",
      adopted: true,
      age: 6,
      intakeDate: new Date("2021-11-05"),
      adoptionDate: new Date("2021-12-20"),
      medicalRecord: {
        vaccinations: ["Rabies", "Distemper", "Leptospirosis"],
        weightKg: 11.2,
        microchip: "985141004567890"
      },
      photo: "https://example.com/images/bella.jpg"
    },
    {
      id: 7,
      name: "Milo",
      species: "Cat",
      breed: "Maine Coon",
      adopted: false,
      age: 3,
      intakeDate: new Date("2023-09-12"),
      medicalRecord: {
        vaccinations: ["FVRCP"],
        weightKg: 7.5,
        microchip: "985141001122334"
      },
      photo: "https://example.com/images/milo.jpg"
    },
    {
      id: 8,
      name: "Coco",
      species: "Bird",
      breed: "Cockatiel",
      adopted: false,
      age: 2,
      intakeDate: new Date("2023-06-30"),
      medicalRecord: {
        vaccinations: [],
        weightKg: 0.09,
        microchip: null
      },
      photo: "https://example.com/images/coco.jpg"
    },
    {
      id: 9,
      name: "Rocky",
      species: "Dog",
      breed: "Boxer",
      adopted: true,
      age: 5,
      intakeDate: new Date("2022-03-14"),
      adoptionDate: new Date("2022-05-01"),
      medicalRecord: {
        vaccinations: ["Rabies", "Parvovirus", "Lyme"],
        weightKg: 28.0,
        microchip: "985141007788990"
      },
      photo: "https://example.com/images/rocky.jpg"
    },
    {
      id: 10,
      name: "Cleo",
      species: "Cat",
      breed: "Domestic Shorthair",
      adopted: false,
      age: 7,
      intakeDate: new Date("2023-01-11"),
      medicalRecord: {
        vaccinations: ["FVRCP", "Rabies"],
        weightKg: 4.8,
        microchip: null
      },
      photo: "https://example.com/images/cleo.jpg"
    },
    {
      id: 11,
      name: "Peanut",
      species: "Hamster",
      breed: "Syrian",
      adopted: true,
      age: 1,
      intakeDate: new Date("2023-10-01"),
      adoptionDate: new Date("2023-10-15"),
      medicalRecord: {
        vaccinations: [],
        weightKg: 0.14,
        microchip: null
      },
      photo: "https://example.com/images/peanut.jpg"
    },
    {
      id: 12,
      name: "Shadow",
      species: "Dog",
      breed: "Labrador Retriever",
      adopted: false,
      age: 4,
      intakeDate: new Date("2023-07-22"),
      medicalRecord: {
        vaccinations: ["Rabies", "Distemper", "Bordetella"],
        weightKg: 31.8,
        microchip: "985141005544332"
      },
      photo: "https://example.com/images/shadow.jpg"
    }
  ];