import Funcionario from "../models/funcionario";
import Entrada from "../io/entrada";
import Aeronave from "../models/aeronave";
import fs from "fs";

export default class AssociarFuncionarioEtapa {
    public selecionarFuncionario(): void {
        const funcionarios = Funcionario.carregar();
            
        if (funcionarios.length === 0) {
            console.log("Nenhum funcionário cadastrado.");
            return;
        }

        funcionarios.forEach((f) => {
            console.log(`${f.id} - ${f.nome}`);
        });

        let entrada = new Entrada();
        const index = (entrada.receberTexto("Escolha o número do funcionário: "));

        let funcionarioEscolhido: Funcionario | undefined;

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
    public associarFuncionarioEtapa(funcionario: Funcionario): void {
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
        fs.writeFileSync("data/aeronaves.json", JSON.stringify(aeronaves, null, 2));
    }
}