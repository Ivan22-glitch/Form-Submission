let form = document.getElementById("form")
form.addEventListener("submit", function(event){ 
    event.preventDefault()
    let name = document.getElementById("name").value 
    let email = document.getElementById("email").value 
    let message = document.getElementById('message').value
    if(name&&email&&message) { 
    alert("succesfully submitted")
    }
        else{ 
        alert("please fill every box")
        }
})