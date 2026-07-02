// function hello() {
//   console.log("Hello Node!")
// }
// hello();

// const add = require("./add")
// const sum = add(9, 9);
// console.log(sum);



// console.log("hello there is nothing in the index.js")


// Built Module============
// const os = require('os')
// const a = os.freemem();
// console.log(a);

// const path = require('path')
// console.log(__filename);
// console.log(__dirname);
// console.log(path.basename(__dirname))
// console.log(path.basename(__filename))

// Async way========
// const fs = require('fs');
// fs.readFile('file.txt', 'utf-8', (err, data) => {
//   if (err) {
//     console.log(err);
//     return
//   }
//   console.log(data);
// })

// Sync way========

// const fs = require('fs');
// const file = fs.readFileSync('file.txt', 'utf-8');
// console.log(file);


// const fs = require('fs');
// const file = fs.readFileSync('file.txt', 'utf-8');
// console.log(file);



// function fun1() {
//   process.nextTick(() => console.log("I am func 1 "));
//   setTimeout(() => console.log("I am func setTimeout"))
// }
// function fun2() {
//   console.log("I am func 2");
// }
// function fun3() {
//   console.log("I am func 3");
// }


// fun1();
// fun2();
// fun3();



// const fs = require('fs');
// fs.readFile(__filename, () => {
//   console.log("I am File")
// })

// process.nextTick(() => console.log("I am process"));
// Promise.resolve().then(() => console.log('This is Promise'));



// const EventEmitter = require('events');
// const emitter = new EventEmitter();

// emitter.on('checkPage', (data) => {
//   console.log('Event Occur', data);
// })

// emitter.emit("checkpage", { message: 'Hello world' })



// Express in JS==========

// const express = require('express');
// const app = express();
// const path = require('path');

// app.get('/', (req, res) => {
//   res.send('<h1>Hello World</h1>')
// })

// app.get('/contact', (req, res) => {
//   res.send('<h1>Contact</h1>')
// })

// app.get('/files', (req, res) => {
//   res.sendFile(path.join(__dirname, 'index.html'))
// })

// app.get('/jsonexample', (req, res) => {
//   res.json([
//     {
//       firstname: 'hello',
//       lastname: "helloLast"
//     },
//     {
//       firstname: "Hii",
//       lastname: 'HiiiiiLast'
//     }
//   ])
// })

// app.listen(3000, () => {
//   console.log("Server is runnig")
// })



// for sending data through api======

// const express = require('express');
// const app = express();
// // const data = require('./data');

// app.get('/api/v1/query', (req, res) => {
//   res.send('Hiiiiiiii')
// })


// app.listen(3000, () => {
//   console.log("server is running")
// })


// For Crude Operation=======

// const express = require('express');
// const app = express();


// app.listen(3000, () => {
//   console.log('Server is runnig')

// })

const a = require('./add.js');
console.log(a);

