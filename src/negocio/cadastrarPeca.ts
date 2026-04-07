import Entrada from "../io/entrada";
import Peca from "../models/peca";
import Aeronave from "../models/aeronave";
import TipoPeca from "../enums/tipoPeca";
import StatusPeca from "../enums/statusPeca";
import fs from "fs";

export default class CadastrarPeca {
    public cadastrarPeca(): void {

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

        let nome = entrada.receberTexto("Digite o nome da peça: ");
        let tipo = entrada.receberTexto("Digite o tipo da peça, NACIONAL ou IMPORTADA: ");
        let fornecedor = entrada.receberTexto("Digite o fornecedor da peça: ");
        let status = entrada.receberTexto("Digite o status da peça, EM_PRODUCAO, EM_TRANSPORTE ou PRONTA: ");
        let peca = new Peca(nome, tipo as TipoPeca, fornecedor, status as StatusPeca);
        peca.salvar();

        aeronaveEscolhida.adicionarPeca(peca);

        fs.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));

        console.log("Peça cadastrada com sucesso!");
    }
}