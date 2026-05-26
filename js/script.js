//El punto de partida de este prgrama es el boton de Calcular Precio

//1. Controlamos el boton de Calcular Precio usando JS
const btnCalcular = document.getElementById("btnCalcular");


//2. Agremaos un "Event Listenner" al boton para controlar lo que sucede cuando el usuario haga click en el.
btnCalcular.addEventListener("click",function(e){

    //3. Evitamos que el formulario se envie y se recargue la pagina
    e.preventDefault();// El form no se manda

    //4. Obtenemos los valores ingresados por el usuario
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value) || 0;
    const cantidad = parseInt(document.getElementById("cantidad").value) || 0;
    const descuento = parseFloat(document.getElementById("descuento").value) || 0;
    const opcionIva = document.getElementById("iva").value;

    let valorIva;
    //5. Realizamos, valor dle IVA
    if(opcionIva ==1){
        valorIva = 13;//IVA del 13%
    }
    else{
        valorIva = 0;//No se aplica Iva
    }

    //6.Obtener los valores claculados
    const subtotal = precio * cantidad;
    
    const valorDescuento = subtotal * (descuento/100);
    const precioConDescuento = subtotal-valorDescuento;
    
    const valorDeIVA = subtotal * (valorIva/100);
    const precioConIva = subtotal + valorDeIVA;

    const precioTotal = subtotal - valorDescuento + valorDeIVA;

    
    //7. Mostrar los resultados al usuario
    document.getElementById("precioOriginal").textContent = "$" + subtotal.toFixed(2);
    document.getElementById("valorIva").textContent = "$" + valorDeIVA.toFixed(2);
    document.getElementById("valorDescuento").textContent = "$" + valorDescuento.toFixed(2);
    document.getElementById("precioFinal").textContent = "$" + precioTotal.toFixed(2);
    

    //8. Retirar la clase "d-none" para mostrar el div de resultado
    document.getElementById("resultado").classList.remove("d-none");
 });