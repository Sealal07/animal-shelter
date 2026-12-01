import {
  fetchAnimals, fetchAnimalById, fetchAnimalRequests
} from './api/shelterApi';

import { NetworkError, NotFoundError } from './errors/ShelterErrors';
import { 
  createAnimalIndex,
  getUniqueBreeds,
  getAllUniqueTags,
  getEnclosuresReport,
  filterAnimals
 } from './services/shelterAnalytics';

// // ВАРИАНТ 1. Через цепочку fetch-.then-.catch
// function loadWithThen():void{
//   console.log('загрузка через .then()');
//   fetchAnimals()
//     .then((animals)=>{
//       console.log('Животные получены:', animals.length);
//       return fetchAnimalRequests();
//     })
//     .then((requests)=>{
//       console.log('Заявки получены:', requests.length);
//     })
//     .catch((error: unknown)=>{
//       console.error('Ошибка в цепочке: ', error);
//     });
// }

// //  ВАРИАНТ 2: async/await + try/catch/finally
// async function initShelterDashboard(forceError=false): Promise<void>{
//     let isLoading = true;
//     console.log('состояние загрузки');
//     try{
//       const [animals, requests] = await Promise.all([
//         fetchAnimals(forceError), fetchAnimalRequests()
//       ]);
//       console.log('Успешно загружено животных: ', animals.length);
//       console.log('Успешно загружено заявок: ', requests.length);
      
//       const missingAnimal = await fetchAnimalById('an-999');
//       console.log(missingAnimal);
//     }catch (error: unknown){
//       if (error instanceof NetworkError){
//         console.warn(`сетевая ошибка: ${error.message}, ${error.statusCode}`);
//       }else if (error instanceof NotFoundError){
//         console.warn(`не найдено: ${error.entityId}: ${error.message}`);
//       }else{
//         console.error(`неизвестная ошибка: ${error}`);
//       }
//     }
// }

// loadWithThen();
// initShelterDashboard(false);

async function runShelterApp():Promise<void>{
  try{
    // 1. праллельная загрузка
    const [animals, requests] = await Promise.all([
      fetchAnimals(), fetchAnimalRequests()
    ]);

    // 2.индексация через Map 
    const animalsById = createAnimalIndex(animals);
    console.log(`Животных в индексе: ${animalsById.size}`);
    
    // 3. уникальные породы
    console.log(`Породы: ${getUniqueBreeds(animals)}`);

    // 4. все теги приюта
    console.log(`Теги: ${getAllUniqueTags(animals)}`);

    // 5. сводка по вольерам
    console.log('Сводка по вольерам:')
    console.table(getEnclosuresReport(animals));

    // 6. фильтрация
    const availableDogs = filterAnimals(animals, {
      species: 'dog', status: 'available'
    });
    console.log(availableDogs);
  }catch(error){
    console.error(error);
  }
}

runShelterApp();