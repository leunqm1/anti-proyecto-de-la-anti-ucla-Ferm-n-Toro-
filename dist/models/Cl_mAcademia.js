import Cl_mIA from "./Cl_mIA.js";
import Cl_mIngles from "./Cl_mIngles.js";
import Cl_mComputacion from "./Cl_mComputacion.js";
export default class Cl_mAcademia {
    acumInversion;
    acumDescuentos;
    cntEdad;
    cntMenorEdad;
    cntMayorEdad;
    cntTotalEstudiantes;
    cntIngles;
    cntComp;
    cntIA;
    constructor() {
        this.acumDescuentos = 0;
        this.acumInversion = 0;
        this.cntEdad = 0;
        this.cntMenorEdad = 0;
        this.cntMayorEdad = 0;
        this.cntTotalEstudiantes = 0;
        this.cntIngles = 0;
        this.cntComp = 0;
        this.cntIA = 0;
    }
    procesarInscripcion(estudiante) {
        this.acumInversion += estudiante.inversionBase();
        this.acumDescuentos += estudiante.calculardescuento();
        if (estudiante.edad < 18)
            this.cntMenorEdad++;
        else if ((estudiante.edad > 50 && estudiante.sexo == "F") || (estudiante.edad > 60 && estudiante.sexo == "M"))
            this.cntMayorEdad++;
        else if (estudiante.edad >= 18)
            this.cntEdad++;
        this.cntTotalEstudiantes++;
        if (estudiante instanceof Cl_mIngles)
            this.cntIngles++;
        else if (estudiante instanceof Cl_mComputacion)
            this.cntComp++;
        else if (estudiante instanceof Cl_mIA)
            this.cntIA++;
    }
    porcentajeMenorEdad() {
        if (this.cntTotalEstudiantes > 0)
            return (this.cntMenorEdad / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcentajeMayorEdad() {
        if (this.cntTotalEstudiantes > 0)
            return (this.cntMayorEdad / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcentajeEdad() {
        if (this.cntTotalEstudiantes > 0)
            return (this.cntEdad / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcIngles() {
        if (this.cntTotalEstudiantes > 0)
            return (this.cntIngles / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcComp() {
        if (this.cntTotalEstudiantes > 0)
            return (this.cntComp / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcIA() {
        if (this.cntTotalEstudiantes > 0)
            return (this.cntIA / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
}
//# sourceMappingURL=Cl_mAcademia.js.map