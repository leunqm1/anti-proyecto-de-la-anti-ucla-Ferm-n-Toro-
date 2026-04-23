import Cl_vPersona from "./Cl_vPersona.js";
export default class Cl_vAcademia {
    btInscribir;
    seccionReporte;
    vPersona;
    // Referencias a los campos de texto del reporte
    lblIngresos;
    lblDescuentos;
    lblIngles;
    lblComp;
    lblIA;
    lblMenor;
    lblReg;
    lblMayor;
    constructor() {
        this.btInscribir = document.getElementById("btInscribir");
        this.seccionReporte = document.getElementById("contenedorReporte");
        // Capturamos cada huequito del reporte
        this.lblIngresos = document.getElementById("repIngresos");
        this.lblDescuentos = document.getElementById("repDescuentos");
        this.lblIngles = document.getElementById("repIngles");
        this.lblComp = document.getElementById("repComp");
        this.lblIA = document.getElementById("repIA");
        this.lblMenor = document.getElementById("repMenor");
        this.lblReg = document.getElementById("repReg");
        this.lblMayor = document.getElementById("repMayor");
        this.vPersona = new Cl_vPersona();
        this.vPersona.ocultar();
    }
    reportarInscripcion(datos) {
        // TypeScript te ayuda: si escribes "datos.", te sugiere las opciones
        this.lblIngresos.textContent = datos.ingresos.toFixed(2);
        this.lblDescuentos.textContent = datos.descuentos.toFixed(2);
        this.lblIngles.textContent = datos.pIngles.toFixed(1);
        this.lblComp.textContent = datos.pComp.toFixed(1);
        this.lblIA.textContent = datos.pIA.toFixed(1);
        this.lblMenor.textContent = datos.pMenor.toFixed(1);
        this.lblReg.textContent = datos.pReg.toFixed(1);
        this.lblMayor.textContent = datos.pMayor.toFixed(1);
        if (this.seccionReporte)
            this.seccionReporte.style.display = "block";
    }
    onInscribir(callback) {
        this.btInscribir.onclick = () => {
            if (this.seccionReporte)
                this.seccionReporte.style.display = "none";
            callback();
        };
    }
}
//# sourceMappingURL=Cl_vAcademia.js.map