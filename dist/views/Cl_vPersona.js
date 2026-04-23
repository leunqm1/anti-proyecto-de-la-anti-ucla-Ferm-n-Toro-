export default class Cl_vPersona {
    inNombre;
    inApellido;
    inCedula;
    inFechaNacimiento;
    inSexo;
    inCurso;
    btAceptar;
    btCancelar;
    seccionPrincipal;
    constructor() {
        this.inNombre = document.getElementById("inNombre");
        this.inApellido = document.getElementById("inApellido");
        this.inCedula = document.getElementById("inCedula");
        this.inFechaNacimiento = document.getElementById("inFechaNacimiento");
        this.inSexo = document.getElementById("InSexo");
        this.inCurso = document.getElementById("inCurso");
        this.btAceptar = document.getElementById("btAceptar");
        this.btCancelar = document.getElementById("btCancelar");
        this.seccionPrincipal = document.getElementById("seccionPrincipal");
    }
    get sexo() {
        return this.inSexo.value;
    }
    get curso() {
        return +this.inCurso.value;
    }
    get cedula() {
        return this.inCedula.value;
    }
    get nombre() {
        return this.inNombre.value;
    }
    get apellido() {
        return this.inApellido.value;
    }
    get fechaNacimiento() {
        return this.inFechaNacimiento.value;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "";
        this.inFechaNacimiento.value = "";
        this.inSexo.value = "M";
        this.inCurso.value = "1";
        this.seccionPrincipal.style.display = "block";
    }
    ocultar() {
        this.seccionPrincipal.style.display = "none";
    }
}
//# sourceMappingURL=Cl_vPersona.js.map