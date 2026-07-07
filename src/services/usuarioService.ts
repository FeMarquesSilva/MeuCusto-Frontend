import { api } from "./api";

export async function criarUsuario(data: {
    nome: string;
    cpf: string;
    telefone: string;
    email: string;
}) {
    const response = await api.post("/usuarios", data);

    return response.data;
}