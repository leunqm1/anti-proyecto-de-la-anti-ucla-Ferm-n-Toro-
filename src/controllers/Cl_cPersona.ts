import Cl_mAcademia from "../models/Cl_mAcademia.js";
import Cl_mIA from "../models/Cl_mIA.js";
import Cl_mComputacion from "../models/Cl_mComputacion.js";
import Cl_mIngles from "../models/Cl_mIngles.js";
import Cl_mInscripcion from "../models/Cl_mInscripcion.js";
import Cl_vAcademia from "../views/Cl_vAcademia.js";

export default class Cl_cPersona {
    private vistaMayor: Cl_vAcademia;
    private modelo : Cl_mAcademia;

    constructor(vistaMayor: Cl_vAcademia, modelo: Cl_mAcademia){
        this.vistaMayor = vistaMayor;
        this.modelo = modelo;

        
        this.vistaMayor.onInscribir(() => {
            this.vistaMayor.vPersona.mostrar();
        });

    
        this.vistaMayor.vPersona.onAceptar(() => {
          
            const nombre = this.vistaMayor.vPersona.nombre;
            const apellido = this.vistaMayor.vPersona.apellido;
            const cedula = this.vistaMayor.vPersona.cedula;
            const sexo = this.vistaMayor.vPersona.sexo;
            const fechaNacimiento = this.vistaMayor.vPersona.fechaNacimiento;
            const cursoOpcion = Number(this.vistaMayor.vPersona.curso);

           
           
            let inscripcionEstudiante: Cl_mInscripcion;
            
         
            if (cursoOpcion === 1) {
                inscripcionEstudiante = new Cl_mIngles(nombre, apellido, cedula, sexo, fechaNacimiento);
            } else if (cursoOpcion === 2) {
                inscripcionEstudiante = new Cl_mComputacion(nombre, apellido, cedula, sexo, fechaNacimiento);
            } else {
                inscripcionEstudiante = new Cl_mIA(nombre, apellido, cedula, sexo, fechaNacimiento);
            }

       
            this.modelo.procesarInscripcion(inscripcionEstudiante);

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