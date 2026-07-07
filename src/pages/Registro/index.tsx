import { Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { usuarioSchema, type UsuarioFormData } from "../../schemas/usuarioSchema";

function Registro() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<UsuarioFormData>({
    resolver: zodResolver(usuarioSchema)
  });

  const onSubmit = async (data: UsuarioFormData) => {

    console.log(data);

  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={4}
        sx={{
          width: "100%",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            mb: 4,
          }}
        >
          Criar Conta
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="Nome"
            fullWidth
            {...register("nome")}
            error={!!errors.nome}
            helperText={errors.nome?.message}
          />

          <TextField
            label="CPF"
            fullWidth
            {...register("cpf")}
            error={!!errors.cpf}
            helperText={errors.cpf?.message}
          />

          <TextField
            label="Telefone"
            fullWidth
            {...register("telefone")}
            error={!!errors.telefone}
            helperText={errors.telefone?.message}
          />

          <TextField
            label="E-mail"
            type="email"
            fullWidth
            {...register("email")}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Senha"
            type="password"
            fullWidth
            {...register("senha")}
            error={!!errors.senha}
            helperText={errors.senha?.message}
          />

          <TextField
            label="Confirmar senha"
            type="password"
            fullWidth
            {...register("confirmarSenha")}
            error={!!errors.confirmarSenha}
            helperText={errors.confirmarSenha?.message}
          />

          <Button
            variant="contained"
            size="large"
            onClick={handleSubmit(onSubmit)}
          >
            Cadastrar
          </Button>

          <Button
            variant="text"
            onClick={() => navigate("/")}
          >
            Voltar para o Login
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default Registro;