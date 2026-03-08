import mysql from "mysql2/promise";
import { DB_URI } from "../config/index.js";
import { DatabaseError, STATUS_CODES } from "../utils/app-errors.js"
import { createSchoolTable } from "../modules/school/school.model.js";
import { seedSchools } from "../modules/school/school.seed.js";

let connection = null;

export const databaseConnection = async () => {
    try {
        connection = await mysql.createConnection(DB_URI);
        console.log("DB Connected");
        await createSchoolTable();
        await seedSchools();
    } catch (error) {
        console.log("DB Connection Failed");
        console.log(error);
        process.exit(1);
    }
};

export const getDB = () => {
    if (!connection) throw new DatabaseError("Database not connected", STATUS_CODES.INTERNAL_ERROR, "Database not connected", false);
    return connection;
};