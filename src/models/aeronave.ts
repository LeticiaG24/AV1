import TipoAeronave from "../enums/tipoAeronave";
import Relatorio from "./relatorio";
import Peca from "./peca";
import Etapa from "./etapa";
import Teste from "./teste";
import fs from "fs";
import Funcionario from "./funcionario";

export default class Aeronave {
    public codigo: string;
    public modelo: string;
    public tipo: TipoAeronave;
    public capacidade: number;
    public alcance: number;
    public pecas: Peca[] = [];
    public etapas: Etapa[] = [];
    public testes: Teste[] = [];
    public relatorio?: Relatorio;
    
    constructor(codigo: string, modelo: string, tipo: TipoAeronave, capacidade: number, alcance: number, pecas: Peca[] = [], etapas: Etapa[] = [], testes: Teste[] = [], relatorio?: Relatorio) {
        this.codigo = codigo;
        this.modelo = modelo;
        this.tipo = tipo;
        this.capacidade = capacidade;
        this.alcance = alcance;
        this.pecas = pecas;
        this.etapas = etapas;
        this.testes = testes;
        this.relatorio = relatorio || new Relatorio();
    }

    public detalhes(): void {
        console.log(`Código: ${this.codigo}`);
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Tipo: ${this.tipo}`);
        console.log(`Capacidade: ${this.capacidade} passageiros`);
        console.log(`Alcance: ${this.alcance}`);
    }

    public adicionarPeca(peca: Peca): void {
        this.pecas.push(peca);
    }
    public adicionarEtapa(etapa: Etapa): void {
        this.etapas.push(etapa);
    }
    public adicionarTeste(teste: Teste): void {
        this.testes.push(teste);
    }

    public salvar(): void {
        const caminho = "data/aeronaves.json";

        let aeronaves: Aeronave[] = [];

        if (fs.existsSync(caminho)) {
        const dados = fs.readFileSync(caminho, "utf-8");

        if (dados) {
            try {
                aeronaves = JSON.parse(dados);
            } catch {
                aeronaves = [];
            }
        }
        }

        aeronaves.push(this);
        fs.writeFileSync(caminho, JSON.stringify(aeronaves, null, 2));
    }

    static carregar(): Aeronave[] {
        const caminho = "data/aeronaves.json";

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
            new Aeronave(
            a.codigo,
            a.modelo,
            a.tipo,
            a.capacidade,
            a.alcance,

            // ✅ PECAS
            a.pecas
                ? a.pecas.map((p: any) => new Peca(p.nome, p.tipo, p.fornecedor, p.status))
                : [],

            // ✅ ETAPAS
            a.etapas
                ? a.etapas.map((e: any) =>
                    new Etapa(
                    e.nome,
                    e.prazo,
                    e.status,

                    e.funcionarios
                        ? e.funcionarios.map(
                            (f: any) => new Funcionario(f.id, f.nome, f.telefone, f.endereco, f.usuario, f.senha, f.nivelPermissao)
                        )
                        : []
                    )
                )
                : [],

            a.testes
                ? a.testes.map((t: any) => new Teste(t.tipo, t.resultado))
                : []
            )
        );

        } catch {
        return [];
        }
    }
}