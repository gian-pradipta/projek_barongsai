import express, { Express } from "express";
import cors  from "cors"
const http = require('http');
import {Server} from "socket.io"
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
import TurnamenAndTimService from "./service/TurnamenAndTimService";
import TurnamenAndTimRepository from "./repositories/TurnamenAndTimRepository";
import dotenv from "dotenv"
import path from "path"

dotenv.config()

const app : Express = express();
const URL = process.env.URL;
const PORT = 3000;
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // same as frontend origin
        methods: ["GET", "POST"]
    }
})

app.use(express.json());
app.use(cors())
app.use(express.static(path.join(__dirname, 'dist')));

const db = new Database('barongsai.db');
const penilaianRepository = new PenilaianRepository(db);
const penilaianService = new PenilaianService(penilaianRepository, io);
const penilaianController = new PenilaianController(penilaianService);
const penilaianRoutes = new PenilaianRoutes(penilaianController);

const juriRepository = new JuriRepository(db)
const juriService = new JuriService(juriRepository)
const juriController = new JuriController(juriService)
const juriRoutes = new JuriRoutes(juriController)

const turnamenAndTimRepo = new TurnamenAndTimRepository(db)
const turnamenAndTimService = new TurnamenAndTimService(turnamenAndTimRepo, io)
const turnamenAndTimController = new TurnamenAndTimController(turnamenAndTimService)
const turnamenAndTimRoutes = new TurnamenAndTimRoutes(turnamenAndTimController)

function main() {

    app.use("/api/penilaian", penilaianRoutes.getRouter())
    app.use("/api/judges", juriRoutes.getRouter())
    app.use("/api/turnamen-and-tim", turnamenAndTimRoutes.getRouter())
    server.listen(PORT, () => {
        console.log(`Server is running on ${URL}`)
    })
    app.use("/", (req, res) => {
        res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
}

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('chat message', (msg) => {
    console.log('Message received:', msg);
    const hello = penilaianService.getAllPenilaian("10");
    io.emit('chat message', JSON.stringify(hello));
  });

  socket.on("refresh:curr_turnamen_status", (msg) => {
    socket.broadcast.emit("refresh:curr_turnamen_status", msg)
  })

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

main();