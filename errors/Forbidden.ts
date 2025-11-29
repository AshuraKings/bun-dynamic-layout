export default class Forbidden extends Error {
    constructor(msg: string) {
        super(msg)
    }
}