import { _schueler } from "./schueler";
import { _lehrer } from "./lehrer";
import { _person } from "./person";
import { _schule } from "./schule";
import { _klasse } from "./klasse";


const schueler1 = new _schueler("Matteo Sandholzer", "3bWI", 2024);
const schueler2 = new _schueler("Anna Musterfrau", "4aMD", 2024);
const lehrer1 = new _lehrer("Herr Schwärzler", "SWP");
const lehrer2 = new _lehrer("Herr Schwendinger", "Werkstätten");
const schule1 = new _schule("HTL Dornbirn");
const klasse1 = new _klasse("3bWI", 2024, schule1);
const klasse2 = new _klasse("4aMD", 2024, schule1);


console.log("Schule: " + schule1.schulname);
console.log("Klasse: " + klasse1.klassenname + " im Jahrgang " + klasse1.jahrgang + " an der Schule " + schule1.schulname);
console.log("Klasse: " + klasse2.klassenname + " im Jahrgang " + klasse2.jahrgang + " an der Schule " + schule1.schulname);
console.log(schueler1.name + " ist ein " + schueler1.schueleroderlehrer + " der Klasse " + schueler1.klassenname + " im Jahrgang " + schueler1.jahrgang);
console.log(schueler2.name + " ist ein " + schueler2.schueleroderlehrer + " der Klasse " + schueler2.klassenname + " im Jahrgang " + schueler2.jahrgang);
console.log(lehrer1.name + " ist ein " + lehrer1.schueleroderlehrer + " und unterrichtet im Fach " + lehrer1.fachbereich);
console.log(lehrer2.name + " ist ein " + lehrer2.schueleroderlehrer + " und unterrichtet im Fach " + lehrer2.fachbereich);



filterSchueler(schueler1);
filterSchueler(schueler2);
filterSchueler(lehrer1);
filterSchueler(lehrer2);

function filterSchueler(person: _person) {
    if (person instanceof _schueler) {
        console.log(person.name + " ist ein Schüler.");
    }
}

function filterLehrer(person: _person) {
    if (person instanceof _lehrer) {
        console.log(person.name + " ist ein Lehrer.");
    }
}
