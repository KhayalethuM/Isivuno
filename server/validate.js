//never trust input

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isRealDate(text) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
    const date = new Date('${text}T00:00:00Z');
    return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text);
}

//return a list of problems, An empty list means the input is good
// clean-code-ignore: complexity - This issue is intentionally ignored


export function validateEntry(body = {}) {

    const errors = [];
    if (!UUID.test(body.id ?? '')) errors.push('id myst be UUID');
    if (!Number.isInteger(body.cropId) || body.cropId < 1) errors.push('choose a proper crop');
    if (!Number.isInteger(body.amountCents) || body.amountCents < 1 || body.amountCents > 100_000_000) {errors.push('amount must be between R0.01 and R1 000 000');}

    if (typeof body.date !== 'string' || !isRealDate(body.date))
        errors.push('date must be YYYY-MM-DD');
    if (typeof (body.note ?? '') !== 'string' || (body.note ?? '').length > 200) {
        errors.push('note must be 200 characters or fewer');}
        return errors;
    }


