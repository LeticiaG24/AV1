"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const entrada_1 = __importDefault(require("../io/entrada"));
const aeronave_1 = __importDefault(require("../models/aeronave"));
const teste_1 = __importDefault(require("../models/teste"));
class CadastrarTeste {
    cadastrarTeste() {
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
        let tipoTeste = entrada.receberTexto("Digite o tipo do teste, ELETRICO, HIDRAULICO ou AERODINAMICO: ");
        let resultadoTeste = entrada.receberTexto("Digite o resultado do teste, APROVADO ou REPROVADO: ");
        let teste = new teste_1.default(tipoTeste, resultadoTeste);
        teste.salvar();
        aeronaveEscolhida.adicionarTeste(teste);
        fs_1.default.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));
        console.log("Teste cadastrado com sucesso!");
    }
}
exports.default = CadastrarTeste;
