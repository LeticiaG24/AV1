import Entrada from "../io/entrada";
import statusEtapa from "../enums/statusEtapa";
import Etapa from "../models/etapa";
import Aeronave from "../models/aeronave";
import fs from "fs";

export default class CadastrarEtapa {
    public cadastrarEtapa(): void {
        console.log("Cadastro de Etapa");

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

        let nome = entrada.receberTexto("Digite o nome da etapa: ");
        let prazo = entrada.receberTexto("Digite o prazo da etapa: ");
        let status = entrada.receberTexto("Digite o status da etapa (PENDENTE, ANDAMENTO, CONCLUIDA): ") as statusEtapa;
        let etapa = new Etapa(nome, prazo, status);

        aeronaveEscolhida.adicionarEtapa(etapa);
        console.log(aeronaveEscolhida.etapas);
        fs.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));

        etapa.salvar();
        console.log("Etapa cadastrada com sucesso!");
    }
}