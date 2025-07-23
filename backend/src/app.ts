import express, { Express } from "express";
const app : Express = express();
const PORT = 3000;

app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('Hello, world!');
// });

// app.post('/data', (req, res) => {
//   console.log(req.body);
//   res.send('Data received');
// });

// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

import Database from "better-sqlite3";
import PenilaianRepository from "./repositories/PenilaianRepository";
import PenilaianService from "./service/PenilaianService";
import PenilaianController from "./controllers/PenilaianController";
import PenilaianRoutes from "./routes/PenilaianRoutes";


const db = new Database('barongsai.db');

function main() {
    const penilaianRepository = new PenilaianRepository(db);
    const penilaianService = new PenilaianService(penilaianRepository);
    const penilaianController = new PenilaianController(penilaianService);
    const penilaianRoutes = new PenilaianRoutes(penilaianController);
    app.use("/api/penilaian", penilaianRoutes.getRouter())
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`)
    })
}
main();