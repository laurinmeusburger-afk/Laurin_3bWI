export class _klasse {
    private _klassenname: string;
    private _fachbereich: string;
    private _jahrgang: number;

    constructor(klassenname: string, fachbereich: string, jahrgang: number) {
        this._klassenname = klassenname;
        this._fachbereich = fachbereich;
        this._jahrgang = jahrgang;
    }

    set fachbereich(fachbereich: string) {
        this._fachbereich = fachbereich;
    }
    get fachbereich(): string {
        return this._fachbereich;
    }

    set jahrgang(jahrgang: number) {
        this._jahrgang = jahrgang;
    }   
    get jahrgang(): number {
        return this._jahrgang;
    }

    set klassenname(klassenname: string) {
        this._klassenname = klassenname;
    }
    get klassenname(): string {
        return this._klassenname;
    }

}