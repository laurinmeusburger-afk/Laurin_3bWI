
import { Motor, motoren } from "./Motor.ts";
import { Rad, raeder } from "./Rad.ts";
 
export class Auto {
    constructor(
        public marke: string,
        public baujahr: number,
        public kmstand: number,
        public motor: Motor,
        public raeder: Rad[]
    ) {}
 
    get marke(): string {
        return this.marke;
    }
    set marke(value: string) {
        this.marke = value;
    }   

    get baujahr(): number {
        return this.baujahr;
    }
    set baujahr(value: number) {
        this.baujahr = value;
    }

    get kmstand(): number {
        return this.kmstand;
    }
    set kmstand(value: number) {
        this.kmstand = value;
    }

    get motor(): Motor {
        return this.motor;
    }
    set motor(value: Motor) {
        this.motor = value;
    }

    get raeder(): Rad[] {
        return this.raeder;
    }
    set raeder(value: Rad[]) {
        this.raeder = value;
    }



    printData(): void {
        console.log(
            `Marke: ${this.marke}, Baujahr: ${this.baujahr}, Kilometerstand: ${this.kmstand}`
        );
    }
}
 
export const autos: Auto[] = [];
 
const markenA = [
    "Audi",
    "BMW",
    "Mercedes",
    "VW",
    "Porsche",
    "Opel",
    "Ford",
    "Toyota",
    "Honda",
    "Nissan",
    "Ferrari",
    "Lamborghini",
    "Maserati",
    "Bugatti",
    "McLaren",
    "Aston Martin",
    "Jaguar",
    "Land Rover",
    "Volvo",
    "Subaru",
    "Mazda",
    "Kia",
    "Hyundai",
    "Renault",
    "Peugeot",
    "Citroën",
    "Fiat",
    "Alfa Romeo",
    "Seat",
    "Skoda",
    "Dacia",
    "Jeep",
    "Chrysler",
];
 
const baujahrA = [1990, 1995, 2000, 2005, 2010, 2015, 2020];
 
for (let i = 0; i < 4; i++) {
    autos.push(
        new Auto(
            markenA[Math.floor(Math.random() * markenA.length)],
            baujahrA[Math.floor(Math.random() * baujahrA.length)],
            Math.floor(Math.random() * 20000),
            motoren[i],
            raeder.slice(i * 4, i * 4 + 4) 
        )
    );
}