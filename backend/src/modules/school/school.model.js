import { getDB } from "../../database/index.js";
import { MapMySQLError } from "../../utils/map-mysql-error.js";

export const createSchoolTable = async () => {
    const query = `
        CREATE TABLE IF NOT EXISTS schools (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255) NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL,
            INDEX idx_school_location (latitude, longitude),
            INDEX idx_school_name (name)
        )
    `;

    try {
        console.info("[DB] Initializing schools table...");
        const db = getDB();
        await db.execute(query);
        console.info("[DB] Schools table ready");
    } catch (error) {
        throw MapMySQLError(error);
    }
};