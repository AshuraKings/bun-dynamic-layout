import { beforeEach, describe, expect, test } from 'bun:test'
import { server } from '@/index'
import type MessageDto from '@/dtos/message.dto';

describe('auth serve', () => {
    test('GET /api/auth/register => 405', async () => {
        const response = await fetch(`http://localhost:${server.port}/api/auth/register`, { method: 'GET' });
        expect(response.status).toBe(405);
        const body = await response.json() as MessageDto;
        expect(body.message).toBe('Invalid method access');
    });

    test('POST /api/auth/register => 400 empty json', async () => {
        const response = await fetch(`http://localhost:${server.port}/api/auth/register`, {
            method: 'POST', body: "{}", headers: { 'Content-Type': 'application/json' }
        });
        expect(response.status).toBe(400);
        const body = await response.json();
        console.log(body);
    });

    test('POST /api/auth/register => 400 unknown role', async () => {
        const response = await fetch(`http://localhost:${server.port}/api/auth/register`, {
            method: 'POST',
            body: JSON.stringify({
                username: 'asAdmin',
                pass: '1234@admin',
                fullName: 'Aji Sebastian',
                roleName: 'kosong'
            }),
            headers: { 'Content-Type': 'application/json' }
        });
        expect(response.status).toBe(400);
        const body = await response.json();
        console.log(body);
    });

    test('POST /api/auth/register => 201 success', async () => {
        const response = await fetch(`http://localhost:${server.port}/api/auth/register`, {
            method: 'POST',
            body: JSON.stringify({
                username: 'asAdmin',
                pass: '1234@admin',
                fullName: 'Aji Sebastian',
                roleName: 'admin'
            }),
            headers: { 'Content-Type': 'application/json' }
        });
        expect(response.status).toBe(201);
        const body = await response.json();
        console.log(body);
    });
});
