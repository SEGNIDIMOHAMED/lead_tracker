const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl  = document.getElementById("ul-el")
const deleteBtn = document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")
let myLeads = []
let myLeadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))
if (myLeadsFromLocalStorage){
    myLeads = myLeadsFromLocalStorage
    render(myLeads)
}

tabBtn.addEventListener("click", function(){
    chrome.tabs.query({active:true, currentWindow:true}, function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})
inputBtn.addEventListener("click", function(){
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads) )
    render(myLeads)
    


})

function render(leads){
    let listElements = ""
    for (let i = 0 ; i<leads.length; i++){
        listElements += `<li>
                        <a target="_blank" href ="${leads[i]}">${leads[i]}</a>
        </li>`
    }
    ulEl.innerHTML = listElements
}


deleteBtn.addEventListener("dblclick", function(){
    myLeads=[]
    render(myLeads)
    localStorage.clear()

})