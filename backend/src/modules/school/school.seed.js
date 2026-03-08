import { getDB } from "../../database/index.js";

export const seedSchools = async () => {
    const db = getDB();
    const [rows] = await db.execute("SELECT COUNT(*) as count FROM schools");
    if (rows[0].count > 0) {
        console.log("[DB] Schools already seeded");
        return;
    }
    console.log("[DB] Seeding schools...");
    const query = `
        INSERT INTO schools (name,address,latitude,longitude) VALUES
        ('City Public School','Gomti Nagar, Lucknow',26.8467,80.9462),
        ('Delhi Public School','Indira Nagar, Lucknow',26.8805,80.9856),
        ('St Mary Convent School','Hazratganj, Lucknow',26.8462,80.9468),
        ('Modern Academy','Aliganj, Lucknow',26.8910,80.9450),
        ('Springfield International School','Jankipuram, Lucknow',26.9201,80.8990),
        ('St Francis School','Mahanagar, Lucknow',26.8700,80.9500),
        ('Lucknow Public School','Rajajipuram, Lucknow',26.8350,80.8700),
        ('City Montessori School','Kanpur Road, Lucknow',26.7600,80.8900),
        ('Scholars Academy','Faizabad Road, Lucknow',26.9100,81.0000),
        ('Green Valley School','Chinhat, Lucknow',26.8800,81.0500),
        ('Sunrise Public School','Gomti Nagar Extension',26.8600,81.0200),
        ('Bright Future School','Alambagh, Lucknow',26.8000,80.9000),
        ('National Public School','Aminabad, Lucknow',26.8500,80.9200),
        ('Royal Academy','Kursi Road, Lucknow',26.9105,80.9300),
        ('Little Flower School','Chowk, Lucknow',26.8602,80.9150),
        ('Scholars Public School','Sitapur Road, Lucknow',26.9400,80.9100),
        ('Oxford Public School','Charbagh, Lucknow',26.8300,80.9300),
        ('St Joseph School','Daliganj, Lucknow',26.8750,80.9100),
        ('Bright Minds Academy','BBD University Area',26.8800,81.0300),
        ('Future Stars School','Kalyanpur, Lucknow',26.9200,80.9600),
        ('Heritage School','Sushant Golf City',26.7400,80.9800),
        ('Wisdom Valley School','Vrindavan Colony',26.7700,80.9400),
        ('Sunbeam School','PGI Area, Lucknow',26.7500,80.9200),
        ('Blue Bells School','Telibagh, Lucknow',26.7800,80.9300),
        ('Golden Future Academy','Ashiyana, Lucknow',26.8000,80.9500),
        ('Knowledge Tree School','Chinhat, Lucknow',26.8900,81.0400),
        ('Cambridge Public School','Kapoorthala, Lucknow',26.9000,80.9400),
        ('Scholastic School','Nishatganj, Lucknow',26.8800,80.9300),
        ('Vision Public School','Transport Nagar',26.7800,80.9100),
        ('Global School','Husainganj, Lucknow',26.8400,80.9300)
    `;

    await db.execute(query);

    console.log("[DB] 30 Schools seeded");
};