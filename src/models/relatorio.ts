import Aeronave from "./aeronave";
import Entrada from "../io/entrada";
import path from "path/win32";
import fs from "fs";

export default class Relatorio {
    public gerarRelatorio(): void {
        const aeronaves = Aeronave.carregar();
            
        if (aeronaves.length === 0) {
            console.log("Nenhuma aeronave cadastrada.");
            return;
        }

        aeronaves.forEach((a) => {
            console.log(`${a.codigo} - ${a.modelo}`);
        });

        let entrada = new Entrada();
        const index = (entrada.receberTexto("Escolha o número da aeronave: "));

        let aeronaveEscolhida: Aeronave | undefined;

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
    public SalvarEmArquivo(aeronave: Aeronave): void {
        const pasta = "relatorios";

        if (!fs.existsSync(pasta)) {
            fs.mkdirSync(pasta, { recursive: true });
        }

        const caminho = path.join(pasta, `relatorio_${aeronave.codigo}.txt`);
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
        `
        fs.writeFileSync(caminho, conteudo.trim());

        console.log("Relatório salvo em arquivo.");
    }
}