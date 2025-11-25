import { LitElement, html,css} from "lit";
export class Numero extends LitElement {
  static properties = {
    valor: { type: String }
  };
  constructor() {
    super();
    this.valor = "";
  }
  render() {
    return html`
      <link rel="stylesheet" href="./node_modules/bootstrap/dist/css/bootstrap.min.css">
      <button class="btn btn-warning w-100" data-value="${this.valor}">
        ${this.valor}
      </button>
    `;
  }
}
customElements.define("boton-numero", Numero);
