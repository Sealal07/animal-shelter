import type { Animal, AnimalRequests} from "../types/animal";
import { MOCK_ANIMALS, MOCK_REQUESTS } from "../data/mockAnimals";
import { NetworkError, NotFoundError } from "../errors/ShelterErrors";

// Promise<T>-описывает результат ассинхронной операции, T- какой тип данных вернется при успешном завершении
// pending-в процессе, rejectable-зевершена с ошибкой, fulfilled - успешно завершилась

// вспомогательная функция задержки 
function delay(ms: number): Promise<void>{
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
}

// имитация нестабильной сети 
function simulateNetwork(failureChance=0.2): void{
    if (Math.random() < failureChance){
        throw new NetworkError('Сервер временно недоступен');
    }
}

// 1. получение списка всех животных
export async function fetchAnimals(simulateError=false): Promise<Animal[]>{
    await delay(600); 
    if (simulateError){
        simulateNetwork(1); // 100% ошибка для сети
    }
    //возвращаем копию, чтобы внешний код случайно не мутировал нашу БД
    return MOCK_ANIMALS.map((animal) => ({
        ...animal, tags: [...animal.tags],
    }));
}

// 2. поиск животного по ID
export async function fetchAnimalById(id: string):  Promise<Animal>{
    await delay(400);
    const found = MOCK_ANIMALS.find((item) => item.id === id);
    if (!found){
        throw new NotFoundError('Животное', id);
    }
    return {...found, tags: [...found.tags]};
}

// 3. получение списка заявок
export async function fetchAnimalRequests(): Promise<AnimalRequests[]>{
    await delay(500);
    return MOCK_REQUESTS.map((req) => ({...req}));
}