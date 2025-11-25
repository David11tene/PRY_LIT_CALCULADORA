import { LitElement, html, css} from "lit";
export class Operacion extends LitElement {
  static properties = {
    valor: { type: String },
    tipo: { type: String }
  };
  constructor() {
    super();
    this.valor = "";
    this.tipo = "";
  }
  render() {
    let clase = "btn btn-success w-100";
    let texto = this.valor;
    return html`
      <link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
      <button class="${clase}" data-value="${this.valor}">
        ${texto}
      </button>
    `;
  }
}
customElements.define("boton-operacion", Operacion);

