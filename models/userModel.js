import { dbConnection } from '../db/dbConnection.js';
import { getUser } from './userGenerator.js';

export const userData = [];

for (let i = 0; i < 100; i++) {
  userData.push(getUser());
}

// console.log(userData);

//Using Callback

/* export function createUser() {
  const sql = 'INSERT INTO users (id, name, email, password) VALUES ?';

  dbConnection.query(sql, [userData], (error, results) => {
    if (error) {
      console.error('Error inserting user data:', error);
    } else {
      console.log('User data inserted successfully:', results);
    }
  });

  dbConnection.end();
} */

// Using Promises

/* export function createUser(userData) {
  // Keep the VALUES ? syntax for bulk insertion
  const sql = 'INSERT INTO users (id, name, email, password) VALUES ?';

  // FIX: Wrap userData inside an array so it becomes [ [ [id, name, email, pass], [...] ] ]
  dbConnection
    .query(sql, [userData])
    .then((results) => {
      console.log('User data inserted successfully:', results);
    })
    .catch((error) => {
      console.error('Error inserting user data:', error);
    });
  // ❌ Removed .finally() to keep the connection pool alive for your Express server
} */

// Using Async/await

export async function createUser(userData) {
  const sql = 'INSERT INTO users (id, name, email, password) VALUES ?';

  try {
    const results = await dbConnection.query(sql, [userData]);
    console.log('User data inserted successfully:', results);
  } catch (error) {
    console.error('Error inserting user data:', error);
  }
}