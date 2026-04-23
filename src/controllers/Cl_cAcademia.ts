import Cl_mAcademia from "../models/Cl_mAcademia.js";
import Cl_vAcademia from "../views/Cl_vAcademia.js";
import Cl_cPersona from "./Cl_cPersona.js";

export default class cAcademia {
    private modelo: Cl_mAcademia;
    private vista: Cl_vAcademia;
    private controlador: Cl_cPersona;

    constructor() {
        this.modelo = new Cl_mAcademia();
        this.vista = new Cl_vAcademia();
        this.controlador = new Cl_cPersona(this.vista, this.modelo);

        
        this.vista.onInscribir(() => {
            console.log("1. El controlador escuchó el clic. Intentando abrir formulario...");
            this.vista.vPersona.mostrar();
        });
    }
}

let miPrograma = new cAcademia();