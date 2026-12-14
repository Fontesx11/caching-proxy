import { Command } from "commander";
import { startServer } from "./server.js"

const program = new Command();

program
    .name("caching-proxy")
    .description("Servidor proxy com cache")
    .option("-p, --port <number>", "porta do proxy")
    .option("-o, --origin <url>", "URL do servidor de origem")
    .option("--clear-cache", "limpa o cache e encerra");

program.parse(process.argv);
const options = program.opts();

if (!options.port || !options.origin) {
    console.error("--port e --origin são obrigatórios");
    process.exit(1);
}

startServer({ port: Number(options.port), origin: options.origin });