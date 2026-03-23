import { spawn } from 'child_process';
import http from 'http';

console.log('Starting server...');
const serverProcess = spawn('npm', ['start'], { stdio: 'inherit' });

setTimeout(() => {
  console.log('Sending test request to server...');
  http.get('http://localhost:5000/api/tasks', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      console.log('Status Code:', res.statusCode);
      console.log('Response Body:', data);
      
      console.log('Killing server...');
      serverProcess.kill();
      process.exit(0);
    });
  }).on('error', (err) => {
    console.error('Error during HTTP request:', err);
    serverProcess.kill();
    process.exit(1);
  });
}, 2000);
