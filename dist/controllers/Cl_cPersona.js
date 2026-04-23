import Cl_mAcademia from "../models/Cl_mAcademia.js";
import Cl_mIA from "../models/Cl_mIA.js";
import Cl_mComputacion from "../models/Cl_mComputacion.js";
import Cl_mIngles from "../models/Cl_mIngles.js";
import Cl_vAcademia from "../views/Cl_vAcademia.js";
export default class Cl_cPersona {
    vistaMayor;
    modelo;
    constructor(vistaMayor, modelo) {
        this.vistaMayor = vistaMayor;
        this.modelo = modelo;
        this.vistaMayor.onInscribir(() => {
            this.vistaMayor.vPersona.mostrar();
        });
        this.vistaMayor.vPersona.onAceptar(() => {
            let nombre = this.vistaMayor.vPersona.nombre;
            let apellido = this.vistaMayor.vPersona.apellido;
            let cedula = this.vistaMayor.vPersona.cedula;
            let sexo = this.vistaMayor.vPersona.sexo;
            let fechaNacimiento = this.vistaMayor.vPersona.fechaNacimiento;
            let cursoOpcion = Number(this.vistaMayor.vPersona.curso);
            let nuevoEstudiante;
            if (cursoOpcion === 1) {
                nuevoEstudiante = new Cl_mIngles(nombre, apellido, cedula, sexo, fechaNacimiento);
            }
            else if (cursoOpcion === 2) {
                nuevoEstudiante = new Cl_mComputacion(nombre, apellido, cedula, sexo, fechaNacimiento);
            }
            else {
                nuevoEstudiante = new Cl_mIA(nombre, apellido, cedula, sexo, fechaNacimiento);
            }
            this.modelo.procesarInscripcion(nuevoEstudiante);
            this.vistaMayor.reportarInscripcion({
                ingresos: this.modelo.acumInversion,
                descuentos: this.modelo.acumDescuentos,
                pIngles: this.modelo.porcIngles(),
                pComp: this.modelo.porcComp(),
                pIA: this.modelo.porcIA(),
                pMenor: this.modelo.porcentajeMenorEdad(),
                pReg: this.modelo.porcentajeEdad(),
                pMayor: this.modelo.porcentajeMayorEdad()
            });
            this.vistaMayor.vPersona.ocultar();
        });
        this.vistaMayor.vPersona.onCancelar(() => {
            this.vistaMayor.vPersona.ocultar();
        });
    }
}
const mAcademia = new Cl_mAcademia();
const vAcademia = new Cl_vAcademia();
const controlador = new Cl_cPersona(vAcademia, mAcademia);
//# sourceMappingURL=Cl_cPersona.js.map