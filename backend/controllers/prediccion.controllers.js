import { Tabla } from "../models/prediccion.models.js";

Tabla.create({
    nombre: "Juanino",
    materias: "Matematicas, Cocurriculares, Español, POO",
    calificacionPM: "8, 9, 7, 9",
    asistencia: 20,
    promedio: 8.2,
    grado: 3,
})

Tabla.create({
    nombre: "Pedrito",
    materias: "Matematicas, Artes, Español, POO",
    calificacionPM: "6, 10, 9, 7",
    asistencia: 25,
    promedio: 8,
    grado: 4,
})

Tabla.create({
    nombre: "Emilio",
    materias: "Matematicas, Artes, Ingles, Etica",
    calificacionPM: "8, 9, 7, 9",
    asistencia: 19,
    promedio: 8.2,
    grado: 2,
})

Tabla.create({
    nombre: "Julia",
    materias: "Calculo, Artes, Ingles, Logica",
    calificacionPM: "7, 9, 9, 9",
    asistencia: 22,
    promedio: 8.4,
    grado: 5,
})

Tabla.create({
    nombre: "Leo",
    materias: "Calculo, Artes, Ingles, Logica",
    calificacionPM: "9, 9, 9, 9",
    asistencia: 26,
    promedio: 9,
    grado: 5,
})

Tabla.create({
    nombre: "Valerio",
    materias: "Calculo, Artes, Ingles, Logica",
    calificacionPM: "9, 10, 9, 9",
    asistencia: 25,
    promedio: 9.2,
    grado: 5,
})

Tabla.create({
    nombre: "Mays",
    materias: "Calculo, Artes, Ingles, Logica",
    calificacionPM: "9, 7, 9, 9",
    asistencia: 19,
    promedio: 8.5,
    grado: 5,
})

Tabla.create({
    nombre: "Angel",
    materias: "Calculo, Artes, Ingles, Logica",
    calificacionPM: "6, 7, 7, 8",
    asistencia: 5,
    promedio: 7,
    grado: 5,
})

Tabla.create({
    nombre: "Mario",
    materias: "Calculo, Cocuriculares, Ingles, Logica",
    calificacionPM: "8, 9, 8, 8",
    asistencia: 5,
    promedio: 8.2,
    grado: 5,
})

export const test  = () =>  console.log("Lamando el controlador en app")