export class _schule {
    private _schulname: string;

    constructor(name: string) {
        this._schulname = name;
    }

    get schulname(): string {
        return this._schulname;
    }

    set schulname(schulname: string) {
        this._schulname = schulname;
    }
}