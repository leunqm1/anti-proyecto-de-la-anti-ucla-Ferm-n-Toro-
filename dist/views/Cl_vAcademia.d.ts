import { IReporte } from "../interfaces/iReporte.js";
import Cl_vPersona from "./Cl_vPersona.js";
export default class Cl_vAcademia {
    private btInscribir;
    private seccionReporte;
    vPersona: Cl_vPersona;
    private lblIngresos;
    private lblDescuentos;
    private lblIngles;
    private lblComp;
    private lblIA;
    private lblMenor;
    private lblReg;
    private lblMayor;
    constructor();
    reportarInscripcion(datos: IReporte): void;
    onInscribir(callback: () => void): void;
}
//# sourceMappingURL=Cl_vAcademia.d.ts.map