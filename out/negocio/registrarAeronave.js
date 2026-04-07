"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const entrada_1 = __importDefault(require("../io/entrada"));
const aeronave_1 = __importDefault(require("../models/aeronave"));
class RegistrarAeronave {
    registrarAeronave() {
        let entrada = new entrada_1.default();
        let codigo = entrada.receberTexto("Digite o código da aeronave: ");
        if (aeronave_1.default.carregar().some(a => a.codigo === codigo)) {
            console.log("Código já cadastrado.");
            return;
        }
        let modelo = entrada.receberTexto("Digite o modelo da aeronave: ");
        let tipo = entrada.receberTexto("Digite o tipo da aeronave, COMERCIAL ou MILITAR: ");
        let capacidade = entrada.receberNumero("Digite a capacidade de passageiros: ");
        let alcance = entrada.receberNumero("Digite o alcance da aeronave (em km): ");
        let aeronave = new aeronave_1.default(codigo, modelo, tipo, capacidade, alcance);
        aeronave.salvar();
        console.log("Aeronave registrada com sucesso!");
    }
}
exports.default = RegistrarAeronave;
