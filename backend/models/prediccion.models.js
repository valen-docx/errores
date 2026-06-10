import { Schema, model } from "mongoose";
const Esqueleto_de_tabla  = new Schema({
    nombre: String,
    materias: String,
    calificacionPM: String,
    asistencia: Number,
    promedio: Number,
    grado: Number,
});

export const Tabla = new model(
    "Tabla alumnos",
    Esqueleto_de_tabla,
);