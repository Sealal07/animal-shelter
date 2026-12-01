import type { Animal, AnimalRequests } from "../types/animal";

export const MOCK_ANIMALS: Animal[] = [
    {
        id: 'an-101',
        name: 'Барон',
        species: 'dog',
        breed: 'Немецкая овчарка',
        ageMonth: 24,
        enclosureId: 'A-1',
        status: 'available',
        vaccienated: true,
        tags: ['охрана', 'активный', 'обучен командам']
    },
    {
        id: 'an-102',
        name: 'Луна',
        species: 'cat',
        breed: 'Метис',
        ageMonth: 9,
        enclosureId: 'B-2',
        status: 'reserved',
        vaccienated: true,
        tags: ['ласковая', 'тихая']
    },
];

export const MOCK_REQUESTS: AnimalRequests[] = [
    {
        id: 'req-1',
        animalId: 'an-102',
        applicanteName: 'Иван Петров',
        phone: '+7 (999) 123-45-67',
        createdAt: '2026-11-26'
    }
];