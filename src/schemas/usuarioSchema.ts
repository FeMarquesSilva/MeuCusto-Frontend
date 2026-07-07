import { z } from "zod";

export const usuarioSchema = z.object({
    nome: z
        .string()
        .min(3, "O nome deve possuir pelo menos 3 caracteres."),
        
        cpf: z
        .string()
        .min(11, "CPF inválido.")
        .max(11, 'CPF inválido.'),

    telefone: z
        .string()
        .min(10, "Telefone inválido."),

    email: z
        .email("E-mail inválido."),

    senha: z
        .string()
        .min(6, "A senha deve possuir pelo menos 6 caracteres."),

    confirmarSenha: z.string()
})
.refine((data) => data.senha === data.confirmarSenha, {
    message: "As senhas não coincidem.",
    path: ["confirmarSenha"]
});

export type UsuarioFormData = z.infer<typeof usuarioSchema>;