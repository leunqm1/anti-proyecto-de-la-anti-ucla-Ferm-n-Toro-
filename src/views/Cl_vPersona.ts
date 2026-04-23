export default class Cl_vPersona{
    private inNombre: HTMLInputElement;
    private inApellido: HTMLInputElement;
    private inCedula: HTMLInputElement;
    private inFechaNacimiento: HTMLInputElement;
    private inSexo: HTMLSelectElement;
    private inCurso: HTMLSelectElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private seccionPrincipal: HTMLDivElement;

    constructor(){
        this.inNombre = <HTMLInputElement>document.getElementById("inNombre");
        this.inApellido = <HTMLInputElement>document.getElementById("inApellido");
        this.inCedula = <HTMLInputElement>document.getElementById("inCedula");
        this.inFechaNacimiento = <HTMLInputElement>document.getElementById("inFechaNacimiento");
        this.inSexo = <HTMLSelectElement>document.getElementById("InSexo");
        this.inCurso = <HTMLSelectElement>document.getElementById("inCurso");
        this.btAceptar = <HTMLButtonElement>document.getElementById("btAceptar");
        this.btCancelar = <HTMLButtonElement>document.getElementById("btCancelar");
        this.seccionPrincipal = <HTMLDivElement>document.getElementById("seccionPrincipal");
        
    }

    get sexo(): string{
        return this.inSexo.value;
    }

    get curso(): number{
        return +this.inCurso.value;    
    }
    get cedula(): string{
        return this.inCedula.value;
    }

    get nombre(): string{
        return this.inNombre.value;
    }

    get apellido(): string{
        return this.inApellido.value;
    }

    get fechaNacimiento(): string{
        return this.inFechaNacimiento.value;
    }

    onAceptar(callback: () => void): void{
        this.btAceptar.onclick = callback;
    }

    onCancelar(callback: () => void): void{
        this.btCancelar.onclick = callback;
    }

    mostrar(): void{
        this.inNombre.value = "";
        this.inApellido.value = "";
        this.inCedula.value = "";
        this.inFechaNacimiento.value = "";
        this.inSexo.value = "M";
        this.inCurso.value = "1";
        this.seccionPrincipal.style.display = "block";
    }

    ocultar(): void{
        this.seccionPrincipal.style.display = "none";
    }
        
}