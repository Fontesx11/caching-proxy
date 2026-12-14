# Caching Proxy

CLI que sobe um servidor proxy com cache. Cada requisição é repassada ao servidor de origem e a resposta fica guardada. Se a mesma URL for pedida de novo, a resposta vem do cache, sem passar pela origem.

## Stack

- **Node.js** 20 ou superior (`http` e `fetch` nativos)
- **Commander** (opções da linha de comando)

## Como rodar

```bash
npm install
npm link
```

O `npm link` cria o comando `caching-proxy` na sua máquina. Se der erro de permissão, use `npm install -g --prefix ~/.local .` (o `~/.local/bin` precisa estar no `PATH`).

### Subir o proxy

```bash
caching-proxy --port 3000 --origin http://dummyjson.com
```

```bash
curl -i http://localhost:3000/products
```

O header `X-Cache` mostra de onde veio a resposta:

- `X-Cache: MISS`: veio da origem.
- `X-Cache: HIT`: veio do cache.

Se a origem estiver fora do ar e a URL não estiver no cache, a resposta é `502`.

### Limpar o cache

Com o proxy rodando, em outro terminal:

```bash
caching-proxy --clear-cache --port 3000
```

## Decisões técnicas

- **Cache em memória:** as respostas ficam em um objeto no próprio processo, com a URL como chave. É simples e não depende de outro serviço. O trade-off é que o cache se perde quando o proxy é encerrado.
- **`Set-Cookie` fora do cache:** o cookie vai só para quem fez a requisição original. Se ficasse no cache, seria entregue a outros clientes.

## Limitações

- O cache não expira e não tem limite de tamanho.

## Desafio

Projeto feito como solução do desafio [Caching Proxy](https://roadmap.sh/projects/caching-server), do roadmap.sh.
