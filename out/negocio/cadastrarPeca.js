"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const entrada_1 = __importDefault(require("../io/entrada"));
const peca_1 = __importDefault(require("../models/peca"));
const aeronave_1 = __importDefault(require("../models/aeronave"));
const fs_1 = __importDefault(require("fs"));
class CadastrarPeca {
    cadastrarPeca() {
        const aeronaves = aeronave_1.default.carregar();
        if (aeronaves.length === 0) {
            console.log("Nenhuma aeronave cadastrada.");
            return;
        }
        aeronaves.forEach((a) => {
            console.log(`${a.codigo} - ${a.modelo}`);
        });
        let entrada = new entrada_1.default();
        const index = (entrada.receberTexto("Escolha o número da aeronave: "));
        let aeronaveEscolhida;
        aeronaves.forEach((a) => {
            if (a.codigo === index) {
                aeronaveEscolhida = a;
            }
        });
        if (!aeronaveEscolhida) {
            console.log("Opção inválida");
            return;
        }
        let nome = entrada.receberTexto("Digite o nome da peça: ");
        let tipo = entrada.receberTexto("Digite o tipo da peça, NACIONAL ou IMPORTADA: ");
        let fornecedor = entrada.receberTexto("Digite o fornecedor da peça: ");
        let status = entrada.receberTexto("Digite o status da peça, EM_PRODUCAO, EM_TRANSPORTE ou PRONTA: ");
        let peca = new peca_1.default(nome, tipo, fornecedor, status);
        peca.salvar();
        aeronaveEscolhida.adicionarPeca(peca);
        fs_1.default.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));
        console.log("Peça cadastrada com sucesso!");
    }
}
exports.default = CadastrarPeca;
