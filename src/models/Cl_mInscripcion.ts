import Cl_mPersona from "./Cl_mPersona.js";

export default class Cl_mInscripcion extends Cl_mPersona {
    constructor(n: string, a: string, c: string, s: string, fn: string) {
        super(n, a, c, s, fn);
    }
    inversionBase(): number {
        return 0; 
    }

    calculardescuento(): number {
        let porcentaje = 0;
        if (this.edad < 18) {
            porcentaje = 0.20;
        } else if ((this.edad >= 50 && this.sexo === "F") || (this.edad >= 60 && this.sexo === "M")) {
            porcentaje = 0.40;
        }
        return this.inversionBase() * porcentaje;
    }
}