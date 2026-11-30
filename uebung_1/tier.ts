class Tier {
    private _name: string;
    private _farbe: string;
    private _gewicht: number;
    private _alter: number;

    constructor(name: string, farbe: string, gewicht: number, alter: number) {
        this._name = name;
        this._farbe = farbe;
        this._gewicht = gewicht;
        this._alter = alter;
    }

    set name(name: string) {
        this._name = name;
    }

    get name(): string {
        return this._name;
    }

    set farbe(farbe: string) {
        this._farbe = farbe;
    }

    get farbe(): string {
        return this._farbe;
    }

    public getinfo(): string {
        return `\n------ Tier ------\nName: ${this._name}\nFarbe: ${this._farbe}\nGewicht: ${this._gewicht}\nAlter: ${this._alter}`;
    }

    public printConsole(): void {
        console.log(this.getinfo());
    }
}

class Affe extends Tier {
    private _anzahlBeine: number;
    private _iqLernen: number;

    constructor(name: string, farbe: string, gewicht: number, alter: number, anzahlBeine: number, iqLernen: number) {
        // Achtung zuerst Süperklasse aufrufen
        super(name, farbe, gewicht, alter);
        this._anzahlBeine = anzahlBeine;
        this._iqLernen = iqLernen;
    }

    set iqLernen(iqLernen: number) {
        this._iqLernen = iqLernen;
    }

    get iqLernen(): number {
        return this._iqLernen;
    }

    public getinfo(): string {
        super.getinfo();
        return `\n------ Affe ------\nName: ${this.name}\nFarbe: ${this.farbe}\nAnzahl Beine: ${this._anzahlBeine}\nIQ: ${this._iqLernen}\nAlter: ${this._alter}\nGewicht: ${this._gewicht}`;
    }

}
const tier = new Tier("tier", "rot", 23, 1);
const affe = new Affe("affe", "rot", 150, 3, 2, 100);
tier.printConsole();
affe.printConsole();