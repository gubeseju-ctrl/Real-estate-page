// PARA PONER EL TOKEN Cambia TU_TOKEN_AQUI por tu token real.

import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Ruta para recibir el formulario y reenviar al API
app.post("/enviar-solicitud", async (req, res) => {
  try {
    const apiUrl = "https://zonaclientes.softinm.com/api/bandejadecorreos/guardar_solicitud_inmueble/andres";
    
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer TU_TOKEN_AQUI"
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.json(data);

  } catch (error) {
    console.error("Error enviando datos al API:", error);
    res.status(500).json({ error: "Error en el servidor" });
  }
});

app.listen(3000, () => console.log("Servidor corriendo en http://localhost:3000"));