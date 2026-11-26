import {
  fetchAnimals, fetchAnimalById, fetchAnimalRequests
} from './api/shelterApi';

import { NetworkError, NotFoundError } from './errors/ShelterErrors';

// ВАРИАНТ 1. Через цепочку fetch-.then-.catch
function loadWithThen():void{
  console.log('загрузка через .then()');
  fetchAnimals()
    .then((animals)=>{
      console.log('Животные получены:', animals.length);
      return fetchAnimalRequests();
    })
    .then((requests)=>{
      console.log('Заявки получены:', requests.length);
    })
    .catch((error: unknown)=>{
      console.error('Ошибка в цепочке: ', error);
    });
}

//  ВАРИАНТ 2: async/await + try/catch/finally
async function initShelterDashboard(forceError=false): Promise<void>{
    let isLoading = true;
    console.log('состояние загрузки');
    try{
      const [animals, requests] = await Promise.all([
        fetchAnimals(forceError), fetchAnimalRequests()
      ]);
      console.log('Успешно загружено животных: ', animals.length);
      console.log('Успешно загружено заявок: ', requests.length);
      
      const missingAnimal = await fetchAnimalById('an-999');
      console.log(missingAnimal);
    }catch (error: unknown){
      if (error instanceof NetworkError){
        console.warn(`сетевая ошибка: ${error.message}, ${error.statusCode}`);
      }else if (error instanceof NotFoundError){
        console.warn(`не найдено: ${error.entityId}: ${error.message}`);
      }else{
        console.error(`неизвестная ошибка: ${error}`);
      }
    }
}

loadWithThen();
initShelterDashboard(false);