
var precio = 400000, cantidad = 0;
  var precioSpan = document.querySelector(".precio-inicial");
  var cantidadSpan = document.querySelector(".cantidad");
  var totalSpan = document.querySelector(".valor-total");

  function mostrar(){ 
    precioSpan.innerHTML = precio; 
    cantidadSpan.innerHTML = cantidad; 
    totalSpan.innerHTML = precio * cantidad; 
  }
  mostrar();

  document.querySelectorAll("button")[0].onclick = function(){ cantidad++; mostrar(); }
  document.querySelectorAll("button")[1].onclick = function(){ if(cantidad>0) cantidad--; mostrar(); }
