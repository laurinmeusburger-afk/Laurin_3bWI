import { _person } from "./person";

export class _schueler extends _person {
    private _klassenname: string;
    private _jahrgang: number;
    constructor(name: string, klassenname: string, jahrgang: number) {
        super("Schüler", name);
        this._klassenname = klassenname;
        this._jahrgang = jahrgang;
    }
    get klassenname(): string {
        return this._klassenname;
    }
    set klassenname(klassenname: string) {
        this._klassenname = klassenname;
    }
    get jahrgang(): number {
        return this._jahrgang;
    }
    set jahrgang(jahrgang: number) {
        this._jahrgang = jahrgang;
    }
}
