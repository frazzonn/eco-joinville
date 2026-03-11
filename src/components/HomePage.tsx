import React from "react";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import {
  Box,
  Typography,
  Card,
  CardContent,
  AppBar,
  Toolbar,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const materiais = [
  { path: "moveis", nome: "Móveis" },
  { path: "eletrodomesticos", nome: "Eletrodomésticos" },
  { path: "eletronicos", nome: "Eletrônicos" },
  { path: "oleo-de-cozinha", nome: "Óleo de cozinha" },
  { path: "entulhos", nome: "Entulhos" },
  { path: "reciclaveis", nome: "Recicláveis" },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const escolherMaterial = (material: string) => {
    navigate(`/mapa/${material}`);
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h5">ECO-JOINVILLE</Typography>
          <AccountCircleIcon sx={{ marginLeft: "auto" }} />
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flex: 1,
          padding: 4,
          backgroundColor: "#f5f5f5",
        }}
      >
        <Typography variant="h4" gutterBottom color="#000000">
          Qual o material que você deseja descartar?
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 3,
            marginTop: 3,
          }}
        >
          {materiais.map((material) => (
            <Card
              key={material.path}
              sx={{
                cursor: "pointer",
                textAlign: "center",
                padding: 3,
                "&:hover": {
                  backgroundColor: "#e8f5e9",
                },
              }}
              onClick={() => escolherMaterial(material.path)}
            >
              <CardContent>
                <Typography variant="h6">{material.nome}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default HomePage;
