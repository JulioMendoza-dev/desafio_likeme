const express = require("express");
const cors = require("cors");
const pool = require("./database/db");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Ruta GET, para verificar que el backend funciona
app.get("/", (req, res) => {
  res.send("Backend funcionando 🚀");
});
// Ruta GET,para obtener todos los posts
app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts");
    res.json(result.rows);
  } catch (error) {
    console.error("Error al obtener posts:", error); //respuesta por consola
    res.status(500).json({ error: "Error al obtener posts" }); //respuesta por browser
  }
});

// Ruta POST, para agregar un nuevo post
app.post("/posts", async (req, res) => {
  try {
    const { titulo, img, descripcion, likes } = req.body;
    //  RETURNING *, lo que haces es pedirle a la base de datos que devuelva el registro afectado por la operación (INSERT, UPDATE o DELETE).
    const consulta =
      "INSERT INTO posts (titulo, img, descripcion, likes) VALUES ($1, $2, $3, $4) RETURNING *";
    const values = [titulo, img, descripcion, likes];
    const result = await pool.query(consulta, values);
    res.json({ mensaje: "Post agregado correctamente", post: result.rows[0] });
  } catch (error) {
    console.error("Error al agregar post:", error);
    res.status(500).json({ error: "Error al agregar post" });
  }
});
// Ruta PUT, para dar like a un post
app.put("/posts/like/:id", async (req, res) => {
  try {
    const { id } = req.params;
    //  RETURNING *, lo que haces es pedirle a la base de datos que devuelva el registro afectado por la operación (INSERT, UPDATE o DELETE).
    const result = await pool.query(
      "UPDATE posts SET likes = likes + 1 WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Post no encontrado" });
    }
    res.json({ mensaje: "Like agregado correctamente", post: result.rows[0] });
  } catch (error) {
    console.error("Error al dar like:", error); //respuesta por consola
    res.status(500).json({ error: "Error al dar like" }); //respuesta por browser
  }
});
// Ruta DELETE, para eliminar un post
app.delete("/posts/:id", async (req, res) => {
  try {
    const { id } = req.params;
    //  RETURNING *, lo que haces es pedirle a la base de datos que devuelva el registro afectado por la operación (INSERT, UPDATE o DELETE).
    const result = await pool.query(
      "DELETE FROM posts WHERE id = $1 RETURNING *",
      [id],
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Post no encontrado" });
    }
    res.json({ mensaje: "Post eliminado correctamente", post: result.rows[0] });
  } catch (error) {
    console.error("Error al eliminar post:", error); //respuesta por copnsola
    res.status(500).json({ error: "Error al eliminar post" }); //respuesta por broser
  }
});
// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
