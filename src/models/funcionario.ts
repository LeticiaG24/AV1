import NivelPermissao from "../enums/nivelPermissao";
import fs from "fs";

export default class Funcionario {
    public id: string;
    public nome: string;
    public telefone: string;
    public endereco: string;
    public usuario: string;
    public senha: string;
    public nivelPermissao: NivelPermissao;

    constructor(id: string, nome: string, telefone: string, endereco: string, usuario: string, senha: string, nivelPermissao: NivelPermissao) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
        this.endereco = endereco;
        this.usuario = usuario;
        this.senha = senha;
        this.nivelPermissao = nivelPermissao;
    }

    public autenticar(usuario: string, senha: string): boolean {
        return this.usuario === usuario && this.senha === senha;
    }

    public salvar(): void {
        const caminho = "data/funcionarios.json";

        let funcionarios: Funcionario[] = [];

        if (fs.existsSync(caminho)) {
        const dados = fs.readFileSync(caminho, "utf-8");

        if (dados) {
            try {
            funcionarios = JSON.parse(dados);
            } catch {
            funcionarios = [];
            }
        }
        }

        funcionarios.push(this);
        fs.writeFileSync(caminho, JSON.stringify(funcionarios, null, 2));
    }

    static carregar(): Funcionario[] {
        const caminho = "data/funcionarios.json";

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
            new Funcionario(a.id, a.nome, a.telefone, a.endereco, a.usuario, a.senha, a.nivelPermissao)
        );

        } catch {
            return [];
        }
    }
}