import Entrada from "../io/entrada";
import Aeronave from "../models/aeronave";
import TipoAeronave from "../enums/tipoAeronave";

export default class RegistrarAeronave {
    public registrarAeronave(): void {
        let entrada = new Entrada();
        let codigo = entrada.receberTexto("Digite o código da aeronave: ");
        if (Aeronave.carregar().some(a => a.codigo === codigo)) {
            console.log("Código já cadastrado.");
            return;
        }
        let modelo = entrada.receberTexto("Digite o modelo da aeronave: ");
        let tipo = entrada.receberTexto("Digite o tipo da aeronave, COMERCIAL ou MILITAR: ");
        let capacidade = entrada.receberNumero("Digite a capacidade de passageiros: ");
        let alcance = entrada.receberNumero("Digite o alcance da aeronave (em km): ");
        let aeronave = new Aeronave(codigo, modelo, tipo as TipoAeronave, capacidade, alcance);
        aeronave.salvar();
        console.log("Aeronave registrada com sucesso!");
    }
}