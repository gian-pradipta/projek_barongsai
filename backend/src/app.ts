import express, { Express } from "express";
import os from "os";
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
import PenilaianNagaRepository from "./repositories/PenilaianNagaRepository";
import PenilaianNagaService from "./service/PenilaianNagaService";
import PenilaianServiceContext from "./service/PenilaianServiceContext";
import { readFile, writeFile } from "node:fs/promises";

dotenv.config()

const app : Express = express();
const URL = process.env.URL;
const PORT = 3000;
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
})

app.use(express.json());
app.use(cors())
app.use(express.static(path.join(process.cwd(),  'dist')));

const db = new Database(path.join(process.cwd(),  'barongsai.db'));

const turnamenAndTimRepo = new TurnamenAndTimRepository(db)
const turnamenAndTimService = new TurnamenAndTimService(turnamenAndTimRepo, io)
const turnamenAndTimController = new TurnamenAndTimController(turnamenAndTimService)
const turnamenAndTimRoutes = new TurnamenAndTimRoutes(turnamenAndTimController)

const penilaianRepository = new PenilaianRepository(db);
const penilaianNagaRepository = new PenilaianNagaRepository(db);
const penilaianService = new PenilaianService(penilaianRepository, io);
const penilaianNagaService = new PenilaianNagaService(penilaianNagaRepository, io);
const penilaianServiceContext = new PenilaianServiceContext(turnamenAndTimRepo, penilaianNagaService, penilaianService);

const penilaianController = new PenilaianController(penilaianServiceContext);
const penilaianRoutes = new PenilaianRoutes(penilaianController);

const juriRepository = new JuriRepository(db)
const juriService = new JuriService(juriRepository)
const juriController = new JuriController(juriService)
const juriRoutes = new JuriRoutes(juriController)

function getPrivateLANIPs(): { interface: string; address: string }[] {
  const ignorePatterns = /vmware|virtualbox|vEthernet|loopback|npcap|hyper-v/i;
  return Object.entries(os.networkInterfaces())
    .flatMap(([name, infos]) =>
      (infos ?? [])
        .filter(
          (net) =>
            net.family === "IPv4" &&
            !net.internal &&
            !ignorePatterns.test(name) &&
            (() => {
              const [a, b] = net.address.split(".").map(Number);
              return (
                a === 10 ||
                (a === 172 && b >= 16 && b <= 31) ||
                (a === 192 && b === 168)
              );
            })()
        )
        .map((net) => ({ interface: name, address: net.address }))
    );
}

async function main() {
  let urlRunning = "";
  const ips = getPrivateLANIPs();
  try {
    // const filePath = "./dist/assets/index-Wt9gIerb.js";
    const filePath = path.join(process.cwd(), "dist", "assets", "index-wt9gierb.js");
    const newFilePath = path.join(process.cwd(),  "dist", "assets", "main.js");
    // const newFilePath = "./dist/assets/main.js";
    const oldValue = `http://localhost:${PORT}/`;
    const newValue = `http://${ips[ips.length - 1].address?? "localhost"}:${PORT}/`;
    urlRunning = newValue;
    let content = await readFile(filePath, "utf8");
    const escaped = oldValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(escaped, "g");

    const updated = content.replace(pattern, newValue);
    await writeFile(newFilePath, updated, "utf8");

  } catch (err) {
    console.log("Error:", err);
  }
    app.use("/api/penilaian", penilaianRoutes.getRouter());
    app.use("/api/judges", juriRoutes.getRouter());
    app.use("/api/turnamen-and-tim", turnamenAndTimRoutes.getRouter());
    server.listen(PORT, "0.0.0.0",() => {
        console.log(`Server is running on ${urlRunning}`);
    });
    try {
      app.use("/", (req, res) => {
        res.sendFile(path.join(process.cwd(),"dist",'index.html'));
      });
    } catch (err) {
      console.log(err);
    }

}

io.on('connection', (socket) => {

  socket.on('message', (msg) => {
    io.emit('message', "rank");
  });

  socket.on("change", (msg) => {
    socket.broadcast.emit("change",msg);
  });

  socket.on("refresh:curr_turnamen_status", (msg) => {
    socket.broadcast.emit("refresh:curr_turnamen_status", msg)
  });

});

main();