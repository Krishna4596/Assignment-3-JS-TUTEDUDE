let bodyBackground = document.body;

let box1 = document.getElementById('redbox');
box1.addEventListener('click',(event) =>{
    console.log("redbox");
    box1.style.backgroundColor= 'red';
    box1.style.color="white"
})


let box2 = document.getElementById('bluebox');
box2.addEventListener('click',(event) =>{
    console.log("bluebox");
    box2.style.backgroundColor= 'blue';
    box2.style.color="white"
})


let box3 = document.getElementById('greenbox');
box3.addEventListener('click',(event) =>{
    console.log("greenbox");
    box3.style.backgroundColor= 'green';
    box3.style.color="white"
})


let box4 = document.getElementById('yellowbox');
box4.addEventListener('click',(event) =>{
    console.log("yellowbox");
    box4.style.backgroundColor= 'yellow';
    box4.style.color="white"
})

//  document.getElementById('btn').innerText=("krishna prajapat")

let btn = document.getElementById('greet-btn');
btn.addEventListener('click', function(){
    let name =document.getElementById('username').value;
    let header =document.getElementById('greeting');
    
    if(name.trim() !==""){
        header.textContent = "Hello, "+ name;
    }
    else{
        header.textContent ="Hello";
    }
})