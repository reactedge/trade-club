import {config} from '../../config';
import {ContactError} from './types';

export async function lookupTraderName(id: string, request: typeof fetch = fetch): Promise<string> {
    let rows: unknown;
    try {
        const response = await request(config.directoryUrl, {redirect: 'error', signal: AbortSignal.timeout(5000)});
        if (!response.ok) throw new Error();
        rows = await response.json();
    } catch {
        throw new ContactError(503, 'directory-unavailable', 'Trader directory unavailable');
    }
    if (!Array.isArray(rows)) {
        throw new ContactError(503, 'directory-unavailable', 'Trader directory unavailable');
    }
    const matches = rows.filter(row => typeof row?.id === 'string' && row.id.trim() === id);
    if (!matches.length) throw new ContactError(404, 'invalid-listing', 'Listing unavailable');
    const name = matches[0].name;
    if (matches.length !== 1 || typeof name !== 'string' || !name.trim() || /[<>\p{Cc}]/u.test(name)) {
        throw new ContactError(503, 'directory-unavailable', 'Invalid trader directory entry');
    }
    return name.trim();
}
