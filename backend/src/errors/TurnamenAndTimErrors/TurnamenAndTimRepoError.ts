export class TurnamenAndTimRepoError extends Error {
    name: "INSERT ERROR" | "DELETE ERROR" | "UPDATE ERROR" | "NOT FOUND ERROR";
    constructor(name: TurnamenAndTimRepoError["name"], message: string) {
        super(message);
        this.name = name;
    }
}