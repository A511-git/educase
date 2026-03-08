import { getDB } from "../../database/index.js";
import  { MapMySQLError } from "../../utils/map-mysql-error.js"
class SchoolRepository {

    async addSchool(data) {
        try {
            const query =
            `
                INSERT INTO schools (name,address,latitude,longitude)
                VALUES (?,?,?,?)
            `;

            const [result] = await getDB().execute(query, [
                data.name,
                data.address,
                data.latitude,
                data.longitude,
            ]);

            return result.insertId;
        } catch (error) {
            throw MapMySQLError(error);
        }
    }

    async listSchools(userLat, userLng) {
        try {
            const query = 
            `
               SELECT *,
                (
                  6371 * acos(
                  cos(radians(?)) *
                  cos(radians(latitude)) *
                    cos(radians(longitude) - radians(?)) +
                    sin(radians(?)) *
                    sin(radians(latitude))
                    )
                ) AS distance
                FROM schools
                ORDER BY distance ASC
            `;

            const [result] = await getDB().execute(query, [userLat, userLng, userLat]);
            return result;
        } catch (error) {
            throw MapMySQLError(error);
        }
    }
}

export default new SchoolRepository();