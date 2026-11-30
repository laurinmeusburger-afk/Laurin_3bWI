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

class _klasse {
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

class _person {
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

class _schueler extends _person {
    private _klassenname: string;
    private _jahrgang: number;
    constructor(name: string, klassenname: string, jahrgang: number) {
        super("Schüler", name);
        this._klassenname = klassenname;
        this._jahrgang = jahrgang;
  
}

class _lehrer extends _person {
    private _fachbereich: string;

    constructor(name: string, fachbereich: string) {
        super("Lehrer", name);
        this._fachbereich = fachbereich;
    }
    get fachbereich(): string {
        return this._fachbereich;
    }
    set fachbereich(fachbereich: string) {
        this._fachbereich = fachbereich;
    }
}
