const mongoose = require('mongoose');
const Chat = require("./models/chat.js")

main()
.then(() => {
    console.log("connection successful");
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

Chat.insertMany([{
    from : 'priya',
    to : 'neha',
    msg : 'send me your exam sheets',
    createdAt : new Date()
},
{
    from: 'gauri',
    to : 'shreya',
    msg : 'send me the location',
    createdAt : new Date()
},
{
    from : 'sanvi',
    to : 'priya',
    msg : 'send notes of AOA',
    createdAt : new Date()
}, 
{
    from : 'shelley',
    to : 'tanishka',
    msg : 'call me right now',
     createdAt : new Date()
}]);