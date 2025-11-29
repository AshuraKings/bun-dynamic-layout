import * as z from 'zod';
import MethodNotAllowed from "./MethodNotAllowed";
import NotFoundError from "./NotFoundError";
import Forbidden from './Forbidden';

export function mainError(error: Bun.ErrorLike): Response {
    if (error instanceof NotFoundError) {
        return Response.json({ message: error.message }, { status: 404 });
    }
    if (error instanceof MethodNotAllowed) {
        return Response.json({ message: error.message }, { status: 405 });
    }
    if (error instanceof z.ZodError) {
        return Response.json({ issues: error.issues }, { status: 400 });
    }
    if (error instanceof Forbidden) {
        return Response.json({ message: error.message }, { status: 403 });
    }
    console.log(error);
    return Response.json({ message: error.message }, { status: 500 });
}
