import Cl_mIA from "./Cl_mIA.js";
import Cl_mIngles from "./Cl_mIngles.js";
import Cl_mComputacion from "./Cl_mComputacion.js";
import Cl_mPersona from "./Cl_mPersona.js";
import Cl_mInscripcion from "./Cl_mInscripcion.js";
export default class Cl_mAcademia{
    acumInversion: number;
    acumDescuentos: number;
    cntEdad: number;
    cntMenorEdad: number;
    cntMayorEdad: number;
    cntTotalEstudiantes: number;
    cntIngles: number;
    cntComp: number;
    cntIA: number;
    constructor(){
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

    procesarInscripcion(inscripcion: Cl_mInscripcion):void {
        this.acumInversion += inscripcion.inversionBase();
        this.acumDescuentos += inscripcion.calculardescuento();
        if (inscripcion.edad < 18)
            this.cntMenorEdad++;
        else if ((inscripcion.edad > 50 && inscripcion.sexo == "F") || (inscripcion.edad > 60 && inscripcion.sexo == "M" ))
            this.cntMayorEdad++;
        else if (inscripcion.edad >= 18)
            this.cntEdad++;
        this.cntTotalEstudiantes++;

        if (inscripcion instanceof Cl_mIngles)
            this.cntIngles++
        else if (inscripcion instanceof Cl_mComputacion)
            this.cntComp++
        else if (inscripcion instanceof Cl_mIA)
            this.cntIA++
    }

    porcentajeMenorEdad(): number{
        if (this.cntTotalEstudiantes > 0)
            return (this.cntMenorEdad / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcentajeMayorEdad(): number{
        if (this.cntTotalEstudiantes > 0)
            return (this.cntMayorEdad / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }

    porcentajeEdad(): number{
        if (this.cntTotalEstudiantes > 0)
            return (this.cntEdad / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcIngles(): number{
        if (this.cntTotalEstudiantes > 0)
            return (this.cntIngles / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcComp(): number{
        if (this.cntTotalEstudiantes > 0)
            return (this.cntComp / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
    porcIA(): number{
        if (this.cntTotalEstudiantes > 0)
            return (this.cntIA / this.cntTotalEstudiantes) * 100;
        else
            return 0;
    }
}