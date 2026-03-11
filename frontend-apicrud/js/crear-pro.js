const d = document;
let nameInput = d.querySelector("#productos-select");
let priceInput = d.querySelector("#precio-pro");
let stockInput = d.querySelector("#stock-pro");
let desInput = d.querySelector("#des-pro");
let btnCrear = d.querySelector(".btn-crear");
let img = d.querySelector("#imagen-pro");
let productUpdate;
let nameUser = d.querySelector("#nombre-usuario");
let btnLogout = d.querySelector("#btnLogout");

let getUser = () => {
    let user = JSON.parse(localStorage.getItem("userLogin"));
    nameUser.textContent = user.rol;
};

btnLogout.addEventListener("click", () =>{
    localStorage.removeItem("userLogin");
    location.href = "../login.html";
});

btnCrear.addEventListener("click", () =>{
    let dataProduct = getDataProduct();
    sendDataProduct(dataProduct);
});

d.addEventListener("DOMContentLoaded", ()=>{
    getUser();
    productUpdate = JSON.parse(localStorage.getItem("productEdit"));
    if(productUpdate != null){
        updateDataProduct();
    }
});

let getDataProduct = () => {
    let producto;
    if (nameInput.value && priceInput.value && stockInput.value && desInput.value && img.src){
        producto = {
            nombre: nameInput.value,
            descripcion: desInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: img.src
        }
        priceInput.value = "";
        desInput.value = "";
        stockInput.value = "";
        img.src = "https://m.media-amazon.com/images/I/61XV8PihCwL._SY250_.jpg";
        console.log(producto);
    }else{
        alert("Todos los campos son obligatorios");
    }
    return producto;
};

let sendDataProduct = async(data) => {
    let url = "http://localhost:3000/api/productos";
    try {
        let respuesta = await fetch(url,{
            method: "POST",
            headers:{
            "Content-Type" : "application/json"
            },
            body: JSON.stringify(data)
        });
        if (respuesta.status === 406) {
            alert("Los datos enviados no son admitidos");
        }else{
            let mensaje = await respuesta.json();
            alert(mensaje.message);
            location.href ="../listado-pro.html";
        }
        
    } catch (error) {
        console.log(error);
    }
    
};

let updateDataProduct = () =>{
    nameInput.value = productUpdate.nombre;
    priceInput.value = productUpdate.precio;
    desInput.value = productUpdate.descripcion;
    stockInput.value = productUpdate.stock; 
    img.src = productUpdate.imagen;
    let producto;

    let btnEdit = d.querySelector(".btn-update");
    btnCrear.classList.toggle("d-none");
    btnEdit.classList.toggle("d-none");
    btnEdit.addEventListener("click", ()=>{
        producto = {
            id : productUpdate.id,
            nombre: nameInput.value,
            descripcion: desInput.value,
            precio: priceInput.value,
            stock: stockInput.value,
            imagen: img.src
        }
        localStorage.removeItem("productEdit"); 
        sendUpdateProduct(producto);
    });
};

let sendUpdateProduct = async(pro) => {
    let url = `http://localhost:3000/api/productos/${pro.id}`;
    try {
        let respuesta = await fetch(url,{
            method: "PUT",
            headers:{
            "Content-Type" : "application/json"
            },
            body: JSON.stringify(pro)
        });
        if (respuesta.status === 406) {
            alert("Los datos enviados no son admitidos");
        }else{
            let mensaje = await respuesta.json();
            alert(mensaje.message);
            location.href ="../listado-pro.html";
        }
        
    } catch (error) {
        console.log(error);
    }
};
