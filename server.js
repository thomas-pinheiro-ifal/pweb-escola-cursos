import express from "express";
import router from "./src/routes/index.routes.js";

const app = express();

app.use(express.json());
app.use(router);


const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Escola de Cursos em http://localhost:${PORT}`);
});
