"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const aeronave_1 = __importDefault(require("./aeronave"));
const entrada_1 = __importDefault(require("../io/entrada"));
const win32_1 = __importDefault(require("path/win32"));
const fs_1 = __importDefault(require("fs"));
class Relatorio {
    gerarRelatorio() {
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
        console.log("Informações da Aeronave:");
        aeronaveEscolhida.detalhes();
        console.log("Peças utilizadas:");
        aeronaveEscolhida.pecas.forEach(peca => {
            console.log(`- ${peca.nome}`);
        });
        console.log("Etapas realizadas:");
        aeronaveEscolhida.etapas.forEach(etapa => {
            console.log(`- ${etapa.nome} (Prazo: ${etapa.prazo})`);
        });
        console.log("Resultados dos Testes:");
        aeronaveEscolhida.testes.forEach(teste => {
            console.log(`- ${teste.tipo} (Resultado: ${teste.resultado})`);
        });
        this.SalvarEmArquivo(aeronaveEscolhida);
    }
    //este não é meu ovo de páscoa
    SalvarEmArquivo(aeronave) {
        const pasta = "relatorios";
        if (!fs_1.default.existsSync(pasta)) {
            fs_1.default.mkdirSync(pasta, { recursive: true });
        }
        const caminho = win32_1.default.join(pasta, `relatorio_${aeronave.codigo}.txt`);
        const conteudo = `Relatório

        Informações da Aeronave:
        - Código: ${aeronave.codigo}
        - Modelo: ${aeronave.modelo}
        - Tipo: ${aeronave.tipo}
        - Capacidade: ${aeronave.capacidade} passageiros
        - Alcance: ${aeronave.alcance} km

        Peças utilizadas:
        ${aeronave.pecas.map(peca => `- ${peca.nome}`).join("\n")}

        Etapas realizadas:
        ${aeronave.etapas.map(etapa => `- ${etapa.nome} (Prazo: ${etapa.prazo})`).join("\n")}

        Resultados dos Testes:
        ${aeronave.testes.map(teste => `- ${teste.tipo} (Resultado: ${teste.resultado})`).join("\n")}
        `;
        fs_1.default.writeFileSync(caminho, conteudo.trim());
        console.log("Relatório salvo em arquivo.");
    }
}
exports.default = Relatorio;
