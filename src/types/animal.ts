export type AnimalSpecies = 'dog' | 'cat' | 'rabbit' | 'bird';

export type AnimalStatus = 'available' | 'reserved' | 'adopted';

export interface Animal{
    id: string;
    name: string;
    species: AnimalSpecies;
    breed: string;
    ageMonth: number;
    enclosureId: string;
    status: AnimalStatus;
    vaccienated: boolean;
    tags: string[];
}

export interface AnimalRequests {
    id: string;
    animalId: string;
    applicanteName: string;
    phone: string;
    createdAt: string;
}