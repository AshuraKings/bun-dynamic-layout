import { register } from "./auth.service";

export function authRoutes() {
    return {
        '/api/auth/register': register
    }
}