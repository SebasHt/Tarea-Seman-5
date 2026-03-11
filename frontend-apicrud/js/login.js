const d = document;
let userInput = d.querySelector("#usuarioForm");
let passInput = d.querySelector("#contraForm");
let btnLogin = d.querySelector(".btnLogin");  

btnLogin.addEventListener("click", () => {
    // alert("escribio : " + userInput.value);
    let dataFrom = getData();
    sendData(dataFrom);
});

let getData = () => {
    let user;
    if (userInput.value && passInput.value){
        user = {
            usuario: userInput.value,
            contrasena: passInput.value
        }
        userInput.value = "";
        passInput.value = "";
    }else{
        alert("El usuario y contraseña es obligatorio");
    }
    console.log(user);
    return user;
};

let sendData = async(data) => {
    let url = "http://localhost:3000/api/login";
    try {
        let respuesta = await fetch(url,{
            method: "POST",
            headers:{
            "Content-Type" : "application/json"
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status === 401) {
            alert("El usuario y/o contraseña es incorrecto");
        }else{
            let userLogin = await respuesta.json();
            console.log(userLogin);
            alert(`Bienvenido ${userLogin.rol}`);
            localStorage.setItem("userLogin", JSON.stringify(userLogin));
            window.location.href = "../index.html"
        }
        
    } catch (error) {
        console.log(error);
    }
    
};