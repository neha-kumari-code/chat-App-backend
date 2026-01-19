import {WebSocketServer,WebSocket} from 'ws'
const wss= new WebSocketServer({port:8080})

interface User{
    socket:WebSocket,
    room:string
}
let allSockets:User[]=[]
wss.on("connection",(socket)=>{
    socket.on("message",(message)=>{
        // @ts-ignore
        const parsedMsg=JSON.parse(message.toString())
        if(parsedMsg.type=='join'){
           const exists = allSockets.find(u => u.socket === socket)
          if (!exists) {
          allSockets.push({ socket, room: parsedMsg.payload.roomId })
          }
        }
        if(parsedMsg.type=='chat'){
            let currentUserRoom=null;
           for(let i=0;i<allSockets.length;i++){
            if(allSockets[i]?.socket==socket){
                currentUserRoom=allSockets[i]?.room
            }
           }
           for(let i=0;i<allSockets.length;i++){
            if(allSockets[i]?.room==currentUserRoom && allSockets[i]?.socket!=socket){
                allSockets[i]?.socket.send(parsedMsg.payload.message)
            }
           }
        }
    })
})


// let allSockets:WebSocket[]=[]
// wss.on("connection",function(socket){
//     allSockets.push(socket)
//     socket.on("message",(message)=>{
//         for(let i=0;i<allSockets.length;i++){
//             let s=allSockets[i];
//             s.send(message.toString())
//         }
//     })
//     socket.on("disconnect",()=>{
//         allSockets=allSockets.filter((socket)=>socket!=socket)
//     })
// })