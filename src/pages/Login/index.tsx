import { Button, Container, Paper, Stack, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate()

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
          Meu Custo
        </Typography>

        <Stack spacing={2}>
          <TextField
            label="E-mail"
            fullWidth
          />

          <TextField
            label="Senha"
            type="password"
            fullWidth
          />

          <Button
            variant="contained"
            size="large"
          >
            Entrar
          </Button>

          <Button
            variant="text"
            onClick={() => { navigate('/registro') }}
          >
            Criar conta
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}

export default Login;