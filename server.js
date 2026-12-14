import * as http from "http";

const cache = {}

const HEADERS_IGNORADOS = ["content-encoding", "content-length", "transfer-encoding", "connection", "keep-alive", "x-cache"]

export function startServer({ port, origin }){

    const URL_DOMINIO = origin

    const serve = http.createServer(async (req, res)=>{
        const url = URL_DOMINIO + req.url
        if(req.url === '/--clear-cache'){
            for (const key in cache) delete cache[key];
            res.writeHead(200);
            res.end("Cache limpo");
            return
        }

        try{
            const {response, status, headers, cacheStatus} = await loadData(url)
            res.writeHead(status, {...headers, "X-Cache": cacheStatus})
            
            res.end(response)
        } catch(err){
        console.error(err.message, url)
            res.writeHead(502)
            res.end("Proxy error")
        }
    });


    async function loadData(url){
        if(cache[url]){
            return {...cache[url], cacheStatus: "HIT"};
        }

        const res = await fetch(url)

        const headers = Object.fromEntries(res.headers)
        for (const nome of HEADERS_IGNORADOS) delete headers[nome]

        const cookies = res.headers.getSetCookie()
        delete headers["set-cookie"]

        const data = {
            response: Buffer.from(await res.arrayBuffer()), 
            status: res.status,
            headers
        }

        cache[url] = data

        if(cookies.length) return {...data, headers: {...headers, "set-cookie": cookies}, cacheStatus:"MISS"}
        return {...data, cacheStatus:"MISS"}
    }


    serve.listen(port, ()=> {
        console.log(`Rodando em http://localhost:${port}`)
    })
}

