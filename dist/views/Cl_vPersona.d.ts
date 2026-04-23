export default class Cl_vPersona {
    private inNombre;
    private inApellido;
    private inCedula;
    private inFechaNacimiento;
    private inSexo;
    private inCurso;
    private btAceptar;
    private btCancelar;
    private seccionPrincipal;
    constructor();
    get sexo(): string;
    get curso(): number;
    get cedula(): string;
    get nombre(): string;
    get apellido(): string;
    get fechaNacimiento(): string;
    onAceptar(callback: () => void): void;
    onCancelar(callback: () => void): void;
    mostrar(): void;
    ocultar(): void;
}
//# sourceMappingURL=Cl_vPersona.d.ts.map