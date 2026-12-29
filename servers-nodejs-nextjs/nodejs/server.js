const http = require('http');
const port = 3000;
const server = http.createServer((req,res)=> {
    res.writeHead(200, {
        'Content-Type':'text/html'
    });
    res.end(`
        <script>
            function ingresar(){
             document.getElementById('change').innerText='Hola, ' + document.getElementById('nombre').value;
            }

            </script><h1>Hola, Mundo</h1>
        <h2 id="change">Ingrese su nombre (Si lo desea).</h2>
        <input type="text" placeholder="Ingresar nombre" id="nombre">
        <button onclick="ingresar()">Ingresar</button>   
         <p>Pagina traida a ustedes por </p><a target="_blank" href='https://ar.linkedin.com/in/lucas-blasco-g/es'>Lucas Benjamin Blasco</a>   `)
})

server.listen(port, ()=>{
    console.log(`Server running at http://localhost:${port}`)
})