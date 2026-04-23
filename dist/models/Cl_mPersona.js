export default class Cl_mPersona {
    _nombre;
    _apellido;
    _cedula;
    _sexo;
    _fechaNacimiento;
    constructor(nombre, apellido, cedula, sexo, fechaNacimiento) {
        this._nombre = nombre;
        this._apellido = apellido;
        this._cedula = cedula;
        this._sexo = sexo;
        this._fechaNacimiento = new Date(fechaNacimiento + 'T00:00:00');
    }
    get edad() {
        const hoy = new Date();
        let edad = hoy.getFullYear() - this._fechaNacimiento.getFullYear();
        const mes = hoy.getMonth() - this._fechaNacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < this._fechaNacimiento.getDate())) {
            edad--;
        }
        console.log(`Calculando edad para ${this._nombre}: nació en ${this._fechaNacimiento.getFullYear()}, hoy es ${hoy.getFullYear()}, resultado: ${edad}`);
        return edad;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set apellido(apellido) {
        this._apellido = apellido;
    }
    get apellido() {
        return this._apellido;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set sexo(sexo) {
        this._sexo = sexo;
    }
    get sexo() {
        return this._sexo;
    }
    inversionBase() {
        return 0;
    }
    calculardescuento() {
        let descuento = 0;
        if (this.edad < 18) {
            descuento = 0.20;
        }
        else if ((this.edad >= 50 && this._sexo == "F") || (this.edad >= 60 && this._sexo == "M")) {
            descuento = 0.40;
        }
        return this.inversionBase() * descuento;
    }
}
//# sourceMappingURL=Cl_mPersona.js.map