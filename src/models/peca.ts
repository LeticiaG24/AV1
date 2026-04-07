import TipoPeca from "../enums/tipoPeca";
import StatusPeca from "../enums/statusPeca";
import * as fs from "fs";

export default class Peca {
    public nome: string;
    public tipo: TipoPeca;
    public fornecedor: string;
    public status: StatusPeca;

    constructor(nome: string, tipo: TipoPeca, fornecedor: string, status: StatusPeca) {
        this.nome = nome;
        this.tipo = tipo;
        this.fornecedor = fornecedor;
        this.status = status;
    } 

    public atualizarStatus(novoStatus: StatusPeca): void {
        this.status = novoStatus;
    }

    public salvar(): void {
        const caminho = "data/pecas.json";

        let pecas: Peca[] = [];

        if (fs.existsSync(caminho)) {
        const dados = fs.readFileSync(caminho, "utf-8");

        if (dados) {
            try {
            pecas = JSON.parse(dados);
            } catch {
            pecas = [];
            }
        }
        }

        pecas.push(this);
        fs.writeFileSync(caminho, JSON.stringify(pecas, null, 2));
    }

    static carregar(): Peca[] {
        const caminho = "pecas.json";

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
            new Peca(a.nome, a.tipo, a.fornecedor, a.status)
        );

        } catch {
            return [];
        }
    }
}