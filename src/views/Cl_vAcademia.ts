import { IReporte } from "../interfaces/iReporte.js";
import Cl_vPersona from "./Cl_vPersona.js";

export default class Cl_vAcademia {
    private btInscribir: HTMLButtonElement;
    private seccionReporte: HTMLElement;
    public vPersona: Cl_vPersona;

    // Referencias a los campos de texto del reporte
    private lblIngresos: HTMLElement;
    private lblDescuentos: HTMLElement;
    private lblIngles: HTMLElement;
    private lblComp: HTMLElement;
    private lblIA: HTMLElement;
    private lblMenor: HTMLElement;
    private lblReg: HTMLElement;
    private lblMayor: HTMLElement;

    constructor() {
        this.btInscribir = <HTMLButtonElement>document.getElementById("btInscribir");
        this.seccionReporte = <HTMLElement>document.getElementById("contenedorReporte");
        
        // Capturamos cada huequito del reporte
        this.lblIngresos = <HTMLElement>document.getElementById("repIngresos");
        this.lblDescuentos = <HTMLElement>document.getElementById("repDescuentos");
        this.lblIngles = <HTMLElement>document.getElementById("repIngles");
        this.lblComp = <HTMLElement>document.getElementById("repComp");
        this.lblIA = <HTMLElement>document.getElementById("repIA");
        this.lblMenor = <HTMLElement>document.getElementById("repMenor");
        this.lblReg = <HTMLElement>document.getElementById("repReg");
        this.lblMayor = <HTMLElement>document.getElementById("repMayor");

        this.vPersona = new Cl_vPersona();
        this.vPersona.ocultar();
    }

    reportarInscripcion(datos: IReporte): void {
    // TypeScript te ayuda: si escribes "datos.", te sugiere las opciones
    this.lblIngresos.textContent = datos.ingresos.toFixed(2);
    this.lblDescuentos.textContent = datos.descuentos.toFixed(2);
    this.lblIngles.textContent = datos.pIngles.toFixed(1);
    this.lblComp.textContent = datos.pComp.toFixed(1);
    this.lblIA.textContent = datos.pIA.toFixed(1);
    this.lblMenor.textContent = datos.pMenor.toFixed(1);
    this.lblReg.textContent = datos.pReg.toFixed(1);
    this.lblMayor.textContent = datos.pMayor.toFixed(1);

    if (this.seccionReporte) this.seccionReporte.style.display = "block";
}
    onInscribir(callback: () => void): void {
        this.btInscribir.onclick = () => {
            if (this.seccionReporte) this.seccionReporte.style.display = "none";
            callback();
        };
    }
}