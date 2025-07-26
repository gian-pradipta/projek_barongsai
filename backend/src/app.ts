import express, { Express } from "express";
import cors  from "cors"

const app : Express = express();
const PORT = 3000;

app.use(express.json());
app.use(cors())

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
import JuriRoutes from "./routes/JuriRoutes";
import JuriRepository from "./repositories/JuriRepository";
import JuriService from "./service/JuriService";
import JuriController from "./controllers/JuriController";
import TurnamenAndTimController from "./controllers/TurnamenAndTimController";
import TurnamenAndTimRoutes from "./routes/TurnamenAndTimRoutes";
import TurnamenRepository from "./repositories/TurnamenRepository";
import TurnamenAndTimService from "./service/TurnamenAndTimService";
import TimRepository from "./repositories/TimRepository";
import TurnamenAndTimRepository from "./repositories/TurnamenAndTimRepository";


const db = new Database('barongsai.db');

function main() {
    const penilaianRepository = new PenilaianRepository(db);
    const penilaianService = new PenilaianService(penilaianRepository);
    const penilaianController = new PenilaianController(penilaianService);
    const penilaianRoutes = new PenilaianRoutes(penilaianController);

    const juriRepository = new JuriRepository(db)
    const juriService = new JuriService(juriRepository)
    const juriController = new JuriController(juriService)
    const juriRoutes = new JuriRoutes(juriController)

    const turnamenAndTimRepo = new TurnamenAndTimRepository(db)
    const turnamenAndTimService = new TurnamenAndTimService(turnamenAndTimRepo)
    const turnamenAndTimController = new TurnamenAndTimController(turnamenAndTimService)
    const turnamenAndTimRoutes = new TurnamenAndTimRoutes(turnamenAndTimController)

    app.use("/api/penilaian", penilaianRoutes.getRouter())
    app.use("/api/judges", juriRoutes.getRouter())
    app.use("/api/turnamen-and-tim", turnamenAndTimRoutes.getRouter())
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`)
    })
}
main();