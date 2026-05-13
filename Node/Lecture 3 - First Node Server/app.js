const http = require('http');
// function requestListener(req, res) {
//     console.log(req)
// }
const server = http.createServer((req, res) => {
    console.log(req)
});
// server.listen(3001);

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Server is running on port address https://localhost:${PORT}`)
});

