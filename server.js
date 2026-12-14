import * as http from "http";

const cache = {}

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
            const {response, status, cacheStatus} = await loadData(url)
            res.writeHead(status, {"X-Cache": cacheStatus})
            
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

        const data = {
            response: await res.text(), 
            status: res.status
        }

        cache[url] = data
        return {...data, cacheStatus:"MISS"}
    }


    serve.listen(port, ()=> {
        console.log(`Rodando em http://localhost:${port}`)
    })
}

