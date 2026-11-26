// ошибки соединения с сервером
export class NetworkError extends Error{
    readonly statusCode: number;

    constructor(message: string, statusCode=503){
        super(message);
        this.name = 'NetworkError';
        this.statusCode = statusCode;
    }
}

//  ошибки, когда сущность не найдена
export class NotFoundError extends Error{
    readonly entityId: string;

    constructor(entityName: string, entityId: string){
        super(`${entityName} с ID ${entityId} не найден(а)`);
        this.name = 'NotFoundError';
        this.entityId = entityId;
    }
}