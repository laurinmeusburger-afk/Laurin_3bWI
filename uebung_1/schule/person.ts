export class _person {
    private _name: string;
    private _schueleroderlehrer: string;

    constructor(schueleroderlehrer: string, name: string) {
        this._name = name;
        this._schueleroderlehrer = schueleroderlehrer;
    }

    get name(): string {
        return this._name;
    }

    set name(name: string) {
        this._name = name;
    }

    get schueleroderlehrer(): string {
        return this._schueleroderlehrer;
    }

    set schueleroderlehrer(schueleroderlehrer: string) {
        this._schueleroderlehrer = schueleroderlehrer;
    }
}