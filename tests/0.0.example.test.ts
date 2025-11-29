import { describe, expect, test } from 'bun:test'
import { server } from '@/index'
import type MessageDto from '@/dtos/message.dto';

describe('base serve', () => {
    test('GET / => 200', async () => {
        const response = await fetch(`http://localhost:${server.port}/`, { method: 'GET' });
        expect(response.status).toBe(200)
        const text = await response.text()
        expect(text).toBe('Ok')
    });

    test('GET /unknown => 404', async () => {
        const response = await fetch(`http://localhost:${server.port}/unknown`, { method: 'GET' });
        expect(response.status).toBe(404)
        const body = await response.json() as MessageDto
        expect(body.message).toBe('404 Not Found')
    });

    test('GET /something-error => 500', async () => {
        const response = await fetch(`http://localhost:${server.port}/something-error`, { method: 'GET' });
        expect(response.status).toBe(500)
        const body = await response.json() as MessageDto
        expect(body.message).toBe('any error')
    });

    test('POST / => 405', async () => {
        const response = await fetch(`http://localhost:${server.port}/`, { method: 'POST' });
        expect(response.status).toBe(405)
        const body = await response.json() as MessageDto
        expect(body.message).toBe('Not allowed')
    });
});
