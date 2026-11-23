import { Auto } from "./Auto.ts";
import { Motor } from "./Motor.ts";
import { Rad } from "./Rad.ts";
import { Fuhrpark } from "./Fuhrpark.ts";

const marken = [
    "Audi", "BMW", "Mercedes", "VW", "Porsche",
    "Opel", "Ford", "Toyota", "Honda", "Nissan"
];
const baujahre = [1990, 1995, 2000, 2005, 2010, 2015, 2020];

function zufall(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function erstelleZufallsauto(): Auto {
    const motor = new Motor(
        zufall(60, 400),          // PS
        zufall(1000, 5000),       // ccm
        zufall(40, 150) / 10      // 4.0 - 15.0 l/100km
    );

    const durchmesser = zufall(15, 22);
    const raeder: Rad[] = [];
    for (let position = 1; position <= 4; position++) {
        raeder.push(new Rad(durchmesser, position, zufall(1, 9)));
    }

    return new Auto(
        marken[zufall(0, marken.length - 1)],
        baujahre[zufall(0, baujahre.length - 1)],
        zufall(0, 200000),
        motor,
        raeder
    );
}


const fuhrpark = new Fuhrpark();
for (let i = 0; i < 3; i++) {
    fuhrpark.add(erstelleZufallsauto());
}

fuhrpark.add(
    new Auto("Audi", 2020, 50000, new Motor(150, 2000, 7), [
        new Rad(18, 1, 6),
        new Rad(18, 2, 6),
        new Rad(18, 3, 6),
        new Rad(18, 4, 6)
    ])
);

console.log("=== Alle Autos ===");
fuhrpark.autos.forEach(a => a.printData());

console.log("\n=== Autos mit mindestens 200 PS ===");
fuhrpark.sucheNachMotor(m => m.leistung >= 200).forEach(a => a.printData());

console.log("\n=== Autos mit sparsamem Motor (max. 6 l/100km) ===");
fuhrpark.sucheNachMotor(m => m.verbrauch <= 6).forEach(a => a.printData());

console.log("\n=== Räder mit max. 3 mm Profil ===");
for (const { auto, rad } of fuhrpark.sucheRaeder(3)) {
    console.log(`${auto.marke} (${auto.baujahr}):`);
    rad.printRadData();
}
