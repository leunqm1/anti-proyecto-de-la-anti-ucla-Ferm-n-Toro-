import Cl_mPersona from "./Cl_mPersona.js";
export default class Cl_mAcademia {
    acumInversion: number;
    acumDescuentos: number;
    cntEdad: number;
    cntMenorEdad: number;
    cntMayorEdad: number;
    cntTotalEstudiantes: number;
    cntIngles: number;
    cntComp: number;
    cntIA: number;
    constructor();
    procesarInscripcion(estudiante: Cl_mPersona): void;
    porcentajeMenorEdad(): number;
    porcentajeMayorEdad(): number;
    porcentajeEdad(): number;
    porcIngles(): number;
    porcComp(): number;
    porcIA(): number;
}
//# sourceMappingURL=Cl_mAcademia.d.ts.map