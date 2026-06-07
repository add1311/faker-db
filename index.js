// index.js
import express from 'express'; // or whatever server setup you have
import { createUser, userData } from './models/userModel.js'; 

const app = express();
const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
  
  //  CRITICAL: You must execute the function here and pass the data!
  createUser(userData); 
});