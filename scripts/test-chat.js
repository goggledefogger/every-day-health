const http = require('http');

const data = JSON.stringify({
    messages: [{ role: 'user', content: 'Hello, are you working?' }]
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/chat',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

console.log('Sending request to http://localhost:3000/api/chat...');

const req = http.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);
    res.setEncoding('utf8');

    let body = '';
    res.on('data', (chunk) => {
        console.log(`BODY CHUNK: ${chunk}`);
        body += chunk;
    });

    res.on('end', () => {
        console.log('No more data in response.');
        if (body.includes('0:')) {
            console.log('SUCCESS: Received stream format.');
        } else {
            console.log('WARNING: Did not receive expected stream format.');
        }
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
});

req.write(data);
req.end();
