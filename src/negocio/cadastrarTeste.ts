import fs from "fs";
import Entrada from "../io/entrada";
import Aeronave from "../models/aeronave";
import Teste from "../models/teste";
import ResultadoTeste from "../enums/resultadoTeste";
import TipoTeste from "../enums/tipoTeste";

export default class CadastrarTeste {
    public cadastrarTeste(): void {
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

        let tipoTeste = entrada.receberTexto("Digite o tipo do teste, ELETRICO, HIDRAULICO ou AERODINAMICO: ");
        let resultadoTeste = entrada.receberTexto("Digite o resultado do teste, APROVADO ou REPROVADO: ");
        let teste = new Teste(tipoTeste as TipoTeste, resultadoTeste as ResultadoTeste);
        teste.salvar();

        aeronaveEscolhida.adicionarTeste(teste);

        fs.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));

        console.log("Teste cadastrado com sucesso!");
    }
}