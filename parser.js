#!/usr/bin/env node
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

if (options.clearCache) {
    if (!options.port) {
        console.error("informe a --port do proxy que está rodando");
        process.exit(1);
    }

    try {
        const res = await fetch(`http://localhost:${options.port}/--clear-cache`);
        if (!res.ok) throw new Error(`status ${res.status}`);
        console.log("Cache limpo");
        process.exit(0);
    } catch (err) {
        console.error(`Não foi possível limpar o cache na porta ${options.port}: ${err.message}`);
        process.exit(1);
    }
}

if (!options.port || !options.origin) {
    console.error("--port e --origin são obrigatórios");
    process.exit(1);
}

startServer({ port: Number(options.port), origin: options.origin });