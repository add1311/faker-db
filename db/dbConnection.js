import mysql from 'mysql2/promise';
import dbConfig from './dbConfig.js';


export const dbConnection = await mysql.createConnection(dbConfig);


