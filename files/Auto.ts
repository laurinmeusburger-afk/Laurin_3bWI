import { Motor } from "./Motor.ts";
import { Rad } from "./Rad.ts";

export class Auto {
    private _motor: Motor;
    private _raeder: Rad[];

    constructor(
        public marke: string,
        public baujahr: number,
        public kmstand: number,
        motor: Motor,
        raeder: Rad[]
    ) {
        if (raeder.length !== 4) {
            throw new Error("Ein Auto braucht genau 4 Räder");
        }
        this._motor = motor;
        this._raeder = raeder;
    }

    get motor(): Motor {
        return this._motor;
    }

    get raeder(): Rad[] {
        return this._raeder;
    }

    printData(): void {
        console.log(
            `Marke: ${this.marke}, Baujahr: ${this.baujahr}, Kilometerstand: ${this.kmstand}`
        );
        console.log("  Motor:");
        this._motor.printMotorData();
        console.log("  Räder:");
        this._raeder.forEach(rad => rad.printRadData());
    }
}
