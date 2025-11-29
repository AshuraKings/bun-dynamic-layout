export default class MethodNotAllowed extends Error {
    constructor(msg: string) {
        super(msg)
    }
}