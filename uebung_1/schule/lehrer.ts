import { _person } from "./person";

export class _lehrer extends _person {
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