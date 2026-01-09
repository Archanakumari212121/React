

// let React={
//     createElement:function(tag,{},child){
//         let element=document.createElement(tag)
//         element.innerText=child
//         return element;
//     }
// }
// let n1=React.createElement("h1",{},"hello coder army how are you")
// let reactDOM={
//     Render:function(n1,lel){
//         lel.appendChild(n1)
//     }
// }
// reactDOM.Render(n1,document.getElementById("root"))



const element=React.createElement("h1",{id:"first",style:{backgroundColor:"red"}},"hey how are you")
const element2=React.createElement("h2",{id:"first",style:{backgroundColor:"yellow"}},"i am fine")
const div1=React.createElement("div",{},[element,element2])
const Reactroot=ReactDOM.createRoot(document.getElementById("root"))
Reactroot.render(div1)


