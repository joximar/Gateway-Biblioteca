import 'dotenv/config';
import * as joi from 'joi';

// 1. Definimos la interfaz para las variables de entorno
interface IEnvironmentVars {
    HOST: string;
    PORT: number;
    //colocar las nuevas variables que se puso en el .env de los MS
    AUTHORS_MS_HOST:string;
    AUTHORS_MS_PORT:number;
    USERS_MS_HOST:string,
    USERS_MS_PORT:number,
    BOOKS_MS_HOST:string,
    BOOKS_MS_PORT:number,
}

// 2. Definimos el esquema de validación para las variables de entorno
const envsSchema = joi.object<IEnvironmentVars>({
    HOST: joi.string().required(),
    PORT: joi.number().required(),
    //colocar las  nuevas variables que se puso en el .env de los MS
    AUTHORS_MS_HOST:joi.string().required(),
    AUTHORS_MS_PORT:joi.number().required(),
    USERS_MS_HOST:joi.string().required(),
    USERS_MS_PORT:joi.number().required(),
    BOOKS_MS_HOST:joi.string().required(),
    BOOKS_MS_PORT:joi.number().required(),    
}).unknown(true)

// Validamos las variables de entorno
const { error, value } = envsSchema.validate(process.env);

// Si hay un error, lanzamos una excepción con el mensaje de error
if (error)
    throw new Error(`Error de validación de variables de entorno: ${error}`);

// Si pasa la validación capturamos los valores de process.env completo
const environmentVars: IEnvironmentVars = value;

// Exportamos solo las variables de entorno que necesitamos
export const envVars = {
    HOST: environmentVars.HOST,
    PORT: environmentVars.PORT,
    //colocar las dos nuevas variables que se puso en el .env de los MS
    AUTHORS_MS_HOST:environmentVars.AUTHORS_MS_HOST,
    AUTHORS_MS_PORT:environmentVars.AUTHORS_MS_PORT,
    USERS_MS_HOST:environmentVars.USERS_MS_HOST,
    USERS_MS_PORT:environmentVars.USERS_MS_PORT,
    BOOKS_MS_HOST:environmentVars.BOOKS_MS_HOST,
    BOOKS_MS_PORT:environmentVars.BOOKS_MS_PORT,
}