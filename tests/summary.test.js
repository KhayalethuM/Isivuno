import {describe, expect, it} from 'vitest';
import { summarise } from '../client/src/summary.js';

describe('summarise', ()=>{
    it('works out profit per crop', () =>{
        const entries = [
            {cropId: 1, kind: 'expense', amountCents: 2000},
            {cropId:1, kind: 'sale', amountCents: 5000},
        ];
        expect(summarise(entries, [{id:1, name:'maize'}])).toEqual([
            {crop: 'maize', salesCents: 5000, expenseCents: 2000, profitCents: 3000},
        ]);
    });
});

