import { Auto, autos } from "./Auto.ts";
import { Motor } from "./Motor.ts";
import { Rad } from "./Rad.ts";
 
const motor = new Motor(150, 2000, 7);
 
const raeder: Rad[] = [
    new Rad(18, 1, 6),
    new Rad(18, 2, 6),
    new Rad(18, 3, 6),
    new Rad(18, 4, 6)
];
 
 const auto = new Auto("BMW", 2020, 10000, motor, raeder);
 autos.push(auto);

for (const a of autos) {
    console.log("\n");
    a.printData();
    a.motor.printMotorData();
 
    for (const rad of a.raeder) {
        rad.printRadData();
    }
}
 
console.log("\nAutos mit mindestens 200 PS:");
autos
    .filter(a => a.motor.leistung >= 200)
    .forEach(a => a.printData());                               
 

console.log("\nDiese Räder sollten ausgetauscht werden:");
for (const a of autos) {
    for (const rad of a.raeder) {
        if (rad.profilstand <= 3) {
            console.log(`Auto: ${a.marke}`);
            rad.printRadData();
        }
    }
}

function loescheAutosUnterLeistung(minPs: number): void {
    for (let i = autos.length - 1; i >= 0; i--) {
        if (autos[i].motor.leistung < minPs) {
            autos.splice(i, 1);
        }
    }
}

loescheAutosUnterLeistung(200);

console.log("\nNur diese Autos haben mehr als 200 PS und wurden nicht gelöscht:");
for (const a of autos) {
    console.log("\n");
    a.printData();
    a.motor.printMotorData();
 
    for (const rad of a.raeder) {
        rad.printRadData();
    }
}