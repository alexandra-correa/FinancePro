// ==========================================
// FINANCE PRO - APP.JS FINAL
// ==========================================


// DATOS

let datos = JSON.parse(
localStorage.getItem("finance")
) || [];


let moneda =
localStorage.getItem("moneda")
|| "$";


let graficoActual = null;




// ==========================================
// GUARDAR MOVIMIENTO
// ==========================================


function guardar(){


let movimiento = {


id: Date.now(),


fecha:
new Date().toLocaleDateString(),



tipo:
document.getElementById("tipo").value,



categoria:
document.getElementById("categoria").value,



pago:
document.getElementById("pago").value,



descripcion:
document.getElementById("descripcion").value,



monto:
Number(
document.getElementById("monto").value
)


};




if(
movimiento.descripcion.trim()==="" ||
movimiento.monto<=0
){

alert("Completa todos los campos");

return;

}



datos.push(movimiento);



guardarDatos();


limpiar();


actualizar();


mostrar("dashboard");


}






function guardarDatos(){

localStorage.setItem(
"finance",
JSON.stringify(datos)
);

}





function limpiar(){


document.getElementById(
"descripcion"
).value="";


document.getElementById(
"monto"
).value="";


}







// ==========================================
// ACTUALIZAR TODO
// ==========================================


function actualizar(){



let ingresos=0;

let gastos=0;



datos.forEach(x=>{


if(x.tipo==="ingreso")

ingresos += x.monto;


else

gastos += x.monto;


});





let balance =
ingresos-gastos;




document.getElementById(
"totalIngresos"
).innerHTML =
moneda + formato(ingresos);





document.getElementById(
"totalGastos"
).innerHTML =
moneda + formato(gastos);






document.getElementById(
"balance"
).innerHTML =
moneda + formato(balance);






document.getElementById(
"ahorro"
).innerHTML =
moneda + formato(balance);





tabla();


estadisticas();


ultimos();


crearGrafico();


}






function formato(valor){


return valor.toLocaleString(
"es-ES"
);


}








// ==========================================
// TABLA
// ==========================================



function tabla(){


let cuerpo =
document.getElementById(
"tabla"
);



if(!cuerpo)
return;



let texto =
document.getElementById(
"buscar"
)?.value
.toLowerCase()
||"";



cuerpo.innerHTML="";




datos
.filter(x=>

x.descripcion
.toLowerCase()
.includes(texto)

)

.reverse()



.forEach(x=>{


cuerpo.innerHTML += `


<tr>

<td>${x.fecha}</td>

<td>${x.tipo}</td>

<td>${x.categoria}</td>

<td>${x.descripcion}</td>

<td>${x.pago}</td>

<td>
${moneda}${x.monto}
</td>


<td>


<button onclick="eliminar(${x.id})">

🗑️

</button>


</td>


</tr>


`;


});


}







function eliminar(id){


datos =
datos.filter(
x=>x.id!==id
);



guardarDatos();


actualizar();


}









// ==========================================
// ESTADISTICAS
// ==========================================


function estadisticas(){


let gastos =
datos.filter(
x=>x.tipo==="gasto"
);




let mayor =
gastos.sort(
(a,b)=>b.monto-a.monto
)[0];



let total =
gastos.reduce(
(a,b)=>a+b.monto,
0
);




let promedio =
gastos.length
?
total/gastos.length
:
0;





document.getElementById(
"estadisticas"
).innerHTML = `


<p>
📦 Movimientos:
<b>${datos.length}</b>
</p>


<p>
🔥 Mayor gasto:
<b>
${mayor ?
mayor.descripcion+
" "+moneda+mayor.monto
:
"Sin datos"}
</b>
</p>



<p>
📊 Promedio:
<b>
${moneda}${promedio.toFixed(2)}
</b>
</p>



`;



}









// ==========================================
// ULTIMOS MOVIMIENTOS
// ==========================================



function ultimos(){


let caja =
document.getElementById(
"ultimos"
);



if(!caja)
return;



let lista =
[...datos]
.reverse()
.slice(0,5);



caja.innerHTML="";



if(lista.length===0){

caja.innerHTML=
"Sin movimientos";

return;

}





lista.forEach(x=>{


let icono =
x.tipo==="ingreso"
?
"🟢"
:
"🔴";



caja.innerHTML += `


<div>

${icono}

<b>${x.descripcion}</b>


<br>


${x.fecha}

-

${moneda}${x.monto}


</div>


`;


});



}









// ==========================================
// GRAFICO
// ==========================================



function crearGrafico(){


let canvas =
document.getElementById(
"grafico"
);



if(!canvas)
return;



let categorias={};



datos.forEach(x=>{


if(x.tipo==="gasto"){


categorias[x.categoria]=

(categorias[x.categoria]||0)

+x.monto;


}


});





if(graficoActual){

graficoActual.destroy();

}





graficoActual =
new Chart(
canvas,
{


type:"doughnut",



data:{


labels:
Object.keys(categorias),



datasets:[{


data:
Object.values(categorias),



backgroundColor:[

"#2563eb",
"#16a34a",
"#dc2626",
"#f59e0b",
"#9333ea",
"#0891b2"

]


}]


},



options:{


responsive:true,


plugins:{


legend:{


position:"bottom"


}


}


}


});



}









// ==========================================
// NAVEGACION
// ==========================================


function mostrar(id){



document
.querySelectorAll("main section")
.forEach(x=>

x.classList.add("hidden")

);



document
.getElementById(id)
.classList.remove("hidden");


}







// ==========================================
// MODO OSCURO
// ==========================================



function modoOscuro(){

document.body.classList.toggle(
"dark"
);


}









// ==========================================
// CONFIGURACION
// ==========================================



function guardarPerfil(){


let nombre =
document.getElementById(
"nombreUsuario"
).value;



localStorage.setItem(
"usuario",
nombre
);



alert(
"Perfil guardado: "+nombre
);


}






function guardarMoneda(){


moneda =
document.getElementById(
"moneda"
).value;



localStorage.setItem(
"moneda",
moneda
);



actualizar();


alert(
"Moneda actualizada"
);


}








function exportarDatos(){


let archivo =
JSON.stringify(
datos,
null,
2
);



let blob =
new Blob(
[archivo],
{
type:"application/json"
}
);



let url =
URL.createObjectURL(blob);



let link =
document.createElement("a");


link.href=url;


link.download=
"FinancePro_Backup.json";


link.click();



}







function borrarTodo(){



let confirmar =
confirm(
"¿Eliminar todos los movimientos?"
);



if(confirmar){


datos=[];


localStorage.removeItem(
"finance"
);



actualizar();


}


}








// ==========================================
// INICIO
// ==========================================



actualizar();