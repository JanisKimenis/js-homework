let http = require('http');
http.createServer(function (req, res){
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.end('This is on node.js');
}).listen(8080);