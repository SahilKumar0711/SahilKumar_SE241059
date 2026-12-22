
const http = require('http');

http.createServer((req, res) => {
  res.end('Hello Sahil! Lecture 08 CI/CD Pipeline is working successfully!');
})
.listen(3000);

console.log('Server running on port 3000');
