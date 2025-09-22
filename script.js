import lista from './data.js'
let container=document.querySelector('#container')
let arrow_right=document.querySelector('#arrow_right')
let arrow_left=document.querySelector('#arrow_left')
let index=4
function displayPerson(index){
    container.innerHTML=`<div id="mic">
                <img src=${lista[index].imagine} alt=${lista[index].name} id="pfp">
                <div >
                    <h1 id="nume">${lista[index].name}</h1>
                    <p id="data">${lista[index].data}</p>
                </div>
            </div>
            <p id="stea">${lista[index].stea}</p>
            <p id="text">${lista[index].text}</p>`
}
displayPerson(index)
arrow_right.addEventListener('click',()=>{
    index++
    if(index > 4){
        index=0
    }
    displayPerson(index)
})
arrow_left.addEventListener('click',()=>{
    index--
    if(index < 0){
        index=4
    }
    displayPerson(index)
})