import http, { METHODS } from 'http'
// import { parse } from 'path';
import todos from './todos.js';

// create for each http method - GET, POST, PUT, DELETE

const server = http.createServer((req, res) => {

    const { method, url } = req; // destructure the req object
    const parsedUrl = new URL(url, `http://${req.headers.host}`); // convert the url strings into object so that you can acess the pathname and other properties
    const pathname = parsedUrl.pathname;

    // Set CORS headers (for development) - browser mechanism
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    // Handle preflight requests  - the cors is runnig properly
    if (method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }
    
    // using the GET method

    if(method === 'GET' && url === '/api/todos'){
        res.writeHead(200,{'Content-Type' : "application/json"})
        res.end(JSON.stringify(todos))
    } 
    

    // using POST request 
    else if(method === 'POST' && url === '/api/todos') {

       let body = ''
       req.on('data', chunk => {
            body += chunk.toString()
       })

    //    fire the req.on (end) event triggers to the back-end
        req.on('end', () => {

            try{
                const newTodo = JSON.parse(body)
                newTodo.id = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;  //  the max and after addition it tuns to 3
                todos.push(newTodo)

                res.writeHead(200, {"Content-Type" : "application/json"})
                res.end(JSON.stringify(newTodo)) // send the newTodo to the client
            }catch(error){
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }

        })
    }

    // using the PUT Method - route /todos/id

    else if(method === "PUT" && pathname.startsWith('/api/todos')){
        const id = parseInt(pathname.split('/')[3]);
        let body = ''

        req.on('data', chunk => {
            body += chunk.toString()
        })

        req.on('end', () => {
            try {
                const updatedTodo = JSON.parse(body)
                const index = todos.findIndex(t=> t.id === id)

                if(index === -1){
                    res.writeHead(404, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: 'Todo not found' }));
                }else {
                    todos[index] = {...todos[index], ...updatedTodo}
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(todos[index]));
                }
            }catch(error){
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid JSON' }));
            }
        })
    }

    
    else if(method === 'DELETE' && pathname.startsWith('/api/todos/')){
        const id = parseInt(pathname.split('/')[3]);
        const index = todos.findIndex(t => t.id === id); // find the index in the object

        if(index === -1){
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Todo not found' }))
        }else {
            todos = todos.filter(t => t.id !== id)
            res.writeHead(204);
            res.end();
        }
    }

    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not Found' }));
    }
})

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => console.log(`server is running at http://localhost:${PORT}`))