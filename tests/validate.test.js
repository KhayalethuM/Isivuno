import {describe, expect, it} from 'vitest';
import {validateEntry} from '../server/validate.js';


const good = {
    id : '11111111-1111-4111-8111-111111111111',
    cropId : 1,
    kind: 'sale',
    amountCents: 5000,
    date: '2026-12-22',

};
describe('validateEntry', () => {
    it('accept a good entry', () => {
        expect(validateEntry(good)).toEqual([]);
    });
    it('refuses a date that does not exist', () =>{
        expect(validateEntry({ ...good, date: '2026-02-30'})).toContain('date must be YYYY-MM-DD');
    });
    it('lists every problem', () => {
        expect(validateEntry({})).toHaveLength(4);
    });

});



