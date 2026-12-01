'use strict';

//no npm packages here, so node:18 can run it as it is
const http = require('http');
const net = require('net');

let dbHost = process.env.DB_HOST;
let dbPort = Number(process.env.DB_PORT);

//only checks that the port of db is open, it is not a real mongo query
function checkDb(callback){
    let socket = net.connect(dbPort, dbHost);

    socket.on('connect', function(){
        socket.end();
        callback(true);
    });

    socket.on('error', function(err){
        console.log(err.message);
        callback(false);
    });
}

let server = http.createServer(function(req, res){
    checkDb(function(connected){
        let state = "KO!";
        if(connected){
            state = "OK";
        }

        res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
        res.write("<h1>miapp funcionando</h1>");
        res.write("<p>Servicio web (Node " + process.version + ")</p>");
        res.write("<p>Conexion con " + dbHost + ":" + dbPort + " | " + state + "</p>");
        res.end();
    });
});

server.listen(3000, function(){
    console.log("Listening on port 3000");
    checkDb(function(connected){
        console.log("db connection: " + connected);
    });
});
