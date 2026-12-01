import type { Animal, AnimalSpecies, AnimalStatus } from "../types/animal";

// типы для сводки по одному вольеру 
export interface EnclosureSummary{
    enclosureId: string; 
    totalAnimals: number;
    availableCount: number;
    animalNames: string[];
}

// 1. Индексация животных для мгновенного поиска O(1) 
export function createAnimalIndex(animals: Animal[]): Map<string, Animal>{
    const index = new Map<string, Animal>(); 

    for (const animal of animals){
        index.set(animal.id, animal); // .set() установить
    }
    return index;
}

// 2. Получение уникальных пород через Set
export function getUniqueBreeds(animals: Animal[]): string[]{
    const breedSet = new Set<string>();

    for (const animal of animals){
        breedSet.add(animal.breed);
    }
    // превращаем Set обратно в массив
    return [...breedSet];
}

// 3. Сбор всех уникальных тегов с карточек
export function getAllUniqueTags(animals: Animal[]): string[]{
    const allTags = animals.flatMap((animal)=>animal.tags);
    // .map() -> return [['охрана', 'активный', 'обучен командам'], ['ласковая', 'тихая']]
    // .flat()-> ['охрана', 'активный',..... ]
    return [...new Set(allTags)];
}

// 4. Группировка и подсчет сводки по вольерам 
export function getEnclosuresReport(animals: Animal[]): EnclosureSummary[]{
    // .reduce((accamulator, currentItem)=>{}, initialValue)
    // accamulator - копилка хранит результат предыдущего шага
    // currentItem -  элемент массива
    // initialValue- начальное значение accamulator
    const reportMap = animals.reduce((acc, animal)=>{

        // деструктуризация нужных полей из animal
        const {enclosureId, name, status} = animal;

        // проверяем enclosureId на существование
        const existing = acc.get(enclosureId);
        if(!existing){
            acc.set(enclosureId, {
                enclosureId,
                totalAnimals: 1,
                availableCount: status === 'available' ? 1 : 0,
                animalNames: [name]
            });
        }else{
            acc.set(enclosureId, {
                ...existing,
                totalAnimals: existing.totalAnimals + 1,
                availableCount:
                    existing.availableCount + (status === 'available' ? 1 : 0),
                animalNames: [...existing.animalNames, name]
            });
        }
        return acc;

    }, new Map<string, EnclosureSummary>());
    return [...reportMap.values()];
}

// 5. Фильтрация списка (универсальной)

export interface AnimalFilter{
    species?: AnimalSpecies;
    status?: AnimalStatus;
    onlyVaccinated?: boolean;
}

export function filterAnimals(
    animals: Animal[],
    filter: AnimalFilter
): Animal[]{
    return animals.filter((animal) => {
        if (filter.species && animal.species !== filter.species) return false;
        if (filter.status && animal.status !== filter.status) return false;
        if (filter.onlyVaccinated && !animal.vaccienated) return false;
        return true;
    })
}