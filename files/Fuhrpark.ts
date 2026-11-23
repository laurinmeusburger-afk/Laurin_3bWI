import { Auto } from "./Auto.ts";
import { Motor } from "./Motor.ts";
import { Rad } from "./Rad.ts";

export class Fuhrpark {
    private _autos: Auto[] = [];

    add(auto: Auto): void {
        this._autos.push(auto);
    }

    get autos(): Auto[] {
        return this._autos;
    }

    sucheNachMarke(marke: string): Auto[] {
        return this._autos.filter(a => a.marke === marke);
    }

    // Beliebige Motor-Bedingung, z. B. m => m.leistung >= 200
    sucheNachMotor(bedingung: (motor: Motor) => boolean): Auto[] {
        return this._autos.filter(a => bedingung(a.motor));
    }

    // Autos, die mindestens ein Rad mit höchstens maxProfil mm haben
    sucheAutosMitAbgefahrenenRaedern(maxProfil: number): Auto[] {
        return this._autos.filter(a =>
            a.raeder.some(rad => rad.profilstand <= maxProfil)
        );
    }

    // Einzelne Räder samt zugehörigem Auto
    sucheRaeder(maxProfil: number): { auto: Auto; rad: Rad }[] {
        const ergebnis: { auto: Auto; rad: Rad }[] = [];
        for (const auto of this._autos) {
            for (const rad of auto.raeder) {
                if (rad.profilstand <= maxProfil) {
                    ergebnis.push({ auto, rad });
                }
            }
        }
        return ergebnis;
    }
}
