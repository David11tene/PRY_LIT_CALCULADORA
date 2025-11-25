import { LitElement, html, css} from "lit";


export class BasicCalculator extends LitElement {

  static properties = {
    expresion: { type: String }
  };

  constructor() {
    super();
    this.expresion = "";
  }



  render() {
    return html`
      <link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
      <div class="card bg-dark-subtle">
        <div class="card-header">
          <input type="text" class="form-control form-lg" id="txt_numero" disabled .value="${this.expresion}" placeholder="Ingrese el valor">
        </div>

        <div class="card-body">
          <div class="row g-2">

            <div class="col-3"><boton-numero valor="1"></boton-numero></div>
            <div class="col-3"><boton-numero valor="2"></boton-numero></div>
            <div class="col-3"><boton-numero valor="3"></boton-numero></div>
            <div class="col-3"><boton-operacion valor="+" tipo="operador"></boton-operacion></div>

            <div class="col-3"><boton-numero valor="4"></boton-numero></div>
            <div class="col-3"><boton-numero valor="5"></boton-numero></div>
            <div class="col-3"><boton-numero valor="6"></boton-numero></div>
            <div class="col-3"><boton-operacion valor="-" tipo="operador"></boton-operacion></div>

            <div class="col-3"><boton-numero valor="7"></boton-numero></div>
            <div class="col-3"><boton-numero valor="8"></boton-numero></div>
            <div class="col-3"><boton-numero valor="9"></boton-numero></div>
            <div class="col-3"><boton-operacion valor="*" tipo="operador"></boton-operacion></div>

            <div class="col-3"><boton-numero valor="0"></boton-numero></div>
            <div class="col-6"><button class="btn btn-success w-100" data-value="calcular">=</button></div>
            <div class="col-3"><boton-operacion valor="/" tipo="operador"></boton-operacion></div>

            <div class="col-12"><button class="btn btn-danger w-100" data-value="ce">CE</button></div>
          </div>
        </div>
      </div>
    `;
  }

  firstUpdated() {

    const shadow = this.shadowRoot;
    const display = shadow.getElementById("txt_numero");
    let expresion = this.expresion;

    shadow.addEventListener("click", (e) => {
      const val =
        e.target.dataset.value ||
        e.target.closest("boton-operacion")?.getAttribute("valor") ||
        e.target.closest("boton-numero")?.getAttribute("valor");

      if (!val) return;

      if (val === "ce") {
        expresion = "";
        this.expresion = "";
        display.value = "";
        return;
      }

      if (val === "calcular") {
        expresion = String(Function(`return ${expresion}`)());
      } else {
        expresion += val;
      }

      this.expresion = expresion;
      display.value = expresion;
    });

  }
}

customElements.define("basic-calculator", BasicCalculator);

