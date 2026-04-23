import Cl_mAcademia from "../models/Cl_mAcademia.js";
import Cl_vAcademia from "../views/Cl_vAcademia.js";
export interface IReporte {
    ingresos: number;
    descuentos: number;
    pIngles: number;
    pComp: number;
    pIA: number;
    pMenor: number;
    pReg: number;
    pMayor: number;
}
export default class Cl_cPersona {
    private vistaMayor;
    private modelo;
    constructor(vistaMayor: Cl_vAcademia, modelo: Cl_mAcademia);
}
//# sourceMappingURL=Cl_cPersona.d.ts.map