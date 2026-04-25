import express from 'express';
import mysql2 from 'mysql2/promise';

const app = express();

const dbConfig = {
    host: "localhost",
    port: 3307, 
    user: "root",
    password: '123456',
    database: "retail_store"
};

const runRetailStore = async () => {
    try {
        const connection = await mysql2.createConnection(dbConfig);
        console.log("Connected Successfully to 'retail_store' Database!");

        const [rows] = await connection.execute(`
            SELECT p.ProductName, s.SaleDate, s.QuantitySold
            FROM Sales s
            JOIN Products p ON s.ProductID = p.ProductID
        `);

        console.log("Data from Database:", rows);
        
        await connection.end(); 
    } catch (error) {
        console.error("Connection Failed!", error.message);
    }
};


runRetailStore();

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});