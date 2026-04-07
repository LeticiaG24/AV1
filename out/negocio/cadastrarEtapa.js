"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const entrada_1 = __importDefault(require("../io/entrada"));
const etapa_1 = __importDefault(require("../models/etapa"));
const aeronave_1 = __importDefault(require("../models/aeronave"));
const fs_1 = __importDefault(require("fs"));
class CadastrarEtapa {
    cadastrarEtapa() {
        console.log("Cadastro de Etapa");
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
        let nome = entrada.receberTexto("Digite o nome da etapa: ");
        let prazo = entrada.receberTexto("Digite o prazo da etapa: ");
        let status = entrada.receberTexto("Digite o status da etapa (PENDENTE, ANDAMENTO, CONCLUIDA): ");
        let etapa = new etapa_1.default(nome, prazo, status);
        aeronaveEscolhida.adicionarEtapa(etapa);
        console.log(aeronaveEscolhida.etapas);
        fs_1.default.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));
        etapa.salvar();
        console.log("Etapa cadastrada com sucesso!");
    }
}
exports.default = CadastrarEtapa;
