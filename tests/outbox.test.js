import {beforeEach,describe, expect, it} from 'vitest';
import {addToOutbox, flushOutbox, readOutbox} from '../client/src/outbox.js'

function fakeStorage(){
    const data = [];
    return {
        getItem: (key) => data[key] ?? null,
        setItem: (key,value) => {data[key] = value;},
    };


}

describe('outbox', () => {
    let storage;
    const flush = (send) => flushOutbox(storage, 'thandi', send);
    const left = () => readOutbox(storage, 'thandi').length;
    beforeEach(() =>{
        storage = fakeStorage();
        addToOutbox(storage, 'thandi', {id : 'a'});
    });

    it('keeps records while offline', async () => {
        await flush(async () => { throw new Error('offline');});
        expect(left()).toBe(1);
    });
    it('keeps records when logged out, busy or broken', async () => {
        for (const status of [401, 429, 500]) await flush(async () => status); 
        expect(left()).toBe(1); }); it('removes saved records', async () => { 
        await flush(async () => 201); 
        expect(left()).toBe(0); }); 
        it('reports refused records', async () => { 
        expect(await flush(async () => 400)).toEqual([{ id: 'a' }]); 
        expect(left()).toBe(0); }); 
        it('does not show one person another one\'s records', () => { 
        expect(readOutbox(storage, 'sipho')).toEqual([]); 
    }); 
});

