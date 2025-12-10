// Quick test script to verify event creation works
const http = require('http');

const data = JSON.stringify({
    title: "Node Test Event",
    description: "Testing from Node.js script",
    date: "2025-06-15",
    location: "Paris",
    capacity: 100
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/events',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    },
    timeout: 5000
};

console.log('Sending POST request...');
console.log('Data:', data);

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);

    let responseData = '';

    res.on('data', (chunk) => {
        responseData += chunk;
    });

    res.on('end', () => {
        console.log('Response:', responseData);
        try {
            const json = JSON.parse(responseData);
            console.log('\n✅ SUCCESS! Event created:');
            console.log(JSON.stringify(json, null, 2));
        } catch (e) {
            console.log('Raw response:', responseData);
        }
    });
});

req.on('error', (error) => {
    console.error('❌ Error:', error.message);
});

req.on('timeout', () => {
    console.error('❌ Request timed out');
    req.destroy();
});

req.write(data);
req.end();
