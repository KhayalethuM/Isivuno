import {readFile} from 'node:fs/promises';
import {createPool} from './db.js';


const sql = await readFile(new URL('./schema.sql', import.meta.url), 'utf8');
const urls = [process.env.DATABASE_URL, process.env.TEST_DATABASE_URL].filter(Boolean);


for (const url of urls) {
    const pool = createPool(url);
    await pool.query(sql);
    await pool.end();
}
console.log('Database setup done (${urls.length}).');




