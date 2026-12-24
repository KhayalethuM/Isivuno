//red, green,, refactor - write a failing test, write code that make it pass, tidy up
import { describe,expect, it } from 'vitest';
import { formatRand, toCents } from '../client/src/money.js';
describe('money', ()=> {
    it('turn rand text into cents', () => {
        expect(toCents('45.50')).toBe(4550);
        expect(toCents('45.5')).toBe(4550);
        expect(toCents('19.99')).toBe(1999);

    });

    it('refuses text that is not an amount(number)', () => {
        expect(toCents('abc')).toBeNull();
        expect(toCents('#$%')).toBeNull();
        expect(toCents('')).toBeNull();
        expect(toCents('-5')).toBeNull();

    });

    it('formats cents as rand', ()=> {
        expect(formatRand(4550)).toBe('R45.50');
        expect(formatRand(-100)).toBe('-R1.00');
    });
});