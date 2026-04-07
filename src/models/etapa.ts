import statusEtapa from "../enums/statusEtapa";
import Funcionario from "./funcionario";
import fs from "fs";

export default class Etapa {
    public nome: string;
    public prazo: string;
    public status: statusEtapa;
    public funcionarios: Array<Funcionario>;

    constructor(nome: string, prazo: string, status: statusEtapa, funcionarios: Array<Funcionario> = []) {
        this.nome = nome;
        this.prazo = prazo;
        this.status = status;
        this.funcionarios = funcionarios;
    }

    public iniciar(): void {
        this.status = statusEtapa.ANDAMENTO;
    }

    public finalizar(): void {
        this.status = statusEtapa.CONCLUIDA;
    }

    public associarFuncionario(funcionario: Funcionario): void {
        if (this.funcionarios.some(a => a.id === funcionario.id)) {
            console.log("Funcionário já associado a esta etapa.");
            return;
        } else {
            this.funcionarios.push(funcionario);
        }
    }

    public listarFuncionarios(): Array<Funcionario> {
        return this.funcionarios;
    }
    public salvar(): void {
        const caminho = "data/etapas.json";

        let etapas: Etapa[] = [];

        if (fs.existsSync(caminho)) {
            const dados = fs.readFileSync(caminho, "utf-8");

            if (dados) {
                try {
                    etapas = JSON.parse(dados);
                } catch {
                    etapas = [];
                }
            }
        }

        etapas.push(this);
        fs.writeFileSync(caminho, JSON.stringify(etapas, null, 2));
    }

    static carregar(): Etapa[] {
        const caminho = "data/etapas.json";

        if (!fs.existsSync(caminho)) {
            return [];
        }

        const dados = fs.readFileSync(caminho, "utf-8");

        if (!dados) {
            return [];
        }

        try {
        const lista = JSON.parse(dados);

        return lista.map((a: any) => 
            new Etapa(a.nome, a.prazo, a.status, a.funcionarios)
        );

        } catch {
            return [];
        }
    }
}