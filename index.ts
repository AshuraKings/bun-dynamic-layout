import "reflect-metadata";
import figlet from "figlet";
import NotFoundError from "@/errors/NotFoundError";
import { mainError } from "@/errors";
import { mainRoutes } from "@/modules";

console.log('Hallo');
console.log(figlet.textSync("Dynamic Layout"));

export const server = Bun.serve({
    port: parseInt(Bun.env.HTTP_PORT || ''),
    routes: await mainRoutes(),
    fetch() {
        throw new NotFoundError('404 Not Found');
    }, error: mainError,
});

console.log(`listening on ${server.url}`);
