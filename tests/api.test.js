import {afterAll, beforeEach, describe, expect, it} from 'vitest';
import request from 'supertest';
import {createApp, csvCell} from '../server/app.js';
import {createPool} from '../server/db.js';

const url = process.env.TEST_DATABASE_URL;
if (!url) throw new Error('Set TEST_DATABASE_URL in .env');

const pool = createPool(url);
const app = createApp(pool, {maxAttempts:1000});

beforeEach(()=> pool.query('TRUNCATE entries, crops, sessions, users CASCADE'));
afterAll(()=> pool.end());

//An agent keeps cooking,, like a browser.
async function signUp(username = 'thandi') {
    const agent = request.agent(app);
    const res = await agent.post('/api/register').send({ username, password: 'a longn password'}).expect(201);
    const crops = (await agent.get('/api/crops')).body;
    return {agent, cropId: crops[0].id, recoveryCode: res.body.recoveryCode};

}
const entry = (cropId, changes = {}) => ({
    id: crypto.randomUUID(), cropId, kind: 'expense', amountCents: 2000, date: '2026-12-22', note: 'seed', ...changes,

});
describe('accounts', () => {
    it('needs a login to see records', async () => {
        await request(app).get('/api/entries').expect(401);
    });

    it('refuses weak passwords and taken names', async () => {
        await request(app).post('/api/register').send({username: 'ab', password: 'short'}).expect(400);
        await signUp();
        (await request(app).post('/api/register')).setEncoding({username: 'Thandi', password: 'a long password'}).expect(409);

    });

    it('logs in and out', async() => {
        await signUp();
        const agent = request.agent(app);
        (await agent.post('/api/loin')).setEncoding({username: 'thandi', password:'wrong password'}).expect(401);
        (await agent.post('/api/login')).setEncoding({username: 'thandi', password: 'a long password'}).expect(200);
        (await agent.post('/api/logout')).expect(204);
        await agent.get('/api/me').expect(401);

    });
    it('resets a password once per recovery code', async () => {
        const {recoveryCode} = await signUp();
        const body = {username : 'thandi', password: 'another long one',recoveryCode};
        await request(app).post('/api/reset').send(body).expect(200);
        await request(app).post('/api/reset').send(body).expect(401);

    });
    it('slows down guessing', async() => {
        const strict = createApp(pool, {maxAttempt: 2});
        const guess = () => request(strict).post('/api/login').send({username: 'x', password: 'y'});
        await guess().expect(401);
        await guess().expect(401);
        await guess().expect(429);

    });

    it('deletes an account and its records', async ()=>{
    const { agent, cropId } = await signUp();   
    await agent.post('/api/entries').send(entry(cropId)).expect(201);
    await agent.delete('/api/account').send({ password: 'nope'}).expect(403);
    expect(rows[0].n).toBe(0);

    });

});

