"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const funcionario_1 = __importDefault(require("../models/funcionario"));
const entrada_1 = __importDefault(require("../io/entrada"));
const aeronave_1 = __importDefault(require("../models/aeronave"));
const fs_1 = __importDefault(require("fs"));
class AssociarFuncionarioEtapa {
    selecionarFuncionario() {
        const funcionarios = funcionario_1.default.carregar();
        if (funcionarios.length === 0) {
            console.log("Nenhum funcionário cadastrado.");
            return;
        }
        funcionarios.forEach((f) => {
            console.log(`${f.id} - ${f.nome}`);
        });
        let entrada = new entrada_1.default();
        const index = (entrada.receberTexto("Escolha o número do funcionário: "));
        let funcionarioEscolhido;
        funcionarios.forEach((f) => {
            if (f.id === index) {
                funcionarioEscolhido = f;
            }
        });
        if (!funcionarioEscolhido) {
            console.log("Opção inválida");
            return;
        }
        this.associarFuncionarioEtapa(funcionarioEscolhido);
    }
    associarFuncionarioEtapa(funcionario) {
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
        if (aeronaveEscolhida.etapas.length === 0) {
            console.log("Nenhuma etapa cadastrada para esta aeronave.");
            return;
        }
        aeronaveEscolhida.etapas.forEach((e) => {
            console.log(`- ${e.nome}`);
        });
        const etapaIndex = entrada.receberTexto("Escolha o nome da etapa: ");
        const etapaEscolhida = aeronaveEscolhida.etapas.find(e => e.nome === etapaIndex);
        if (!etapaEscolhida) {
            console.log("Opção inválida");
            return;
        }
        etapaEscolhida.associarFuncionario(funcionario);
        console.log("Funcionário associado à etapa com sucesso!");
        fs_1.default.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));
    }
}
exports.default = AssociarFuncionarioEtapa;
