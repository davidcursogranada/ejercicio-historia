

let nombre; let apellido;let telefono; let dia; let mes; let ano;
nombre="David";
apellido="Biedma";
telefono=644950494;
dia="25";
mes="septiembre";
ano=1994;
let mostrar=`<p>Buenos Dias,</p>
<p> Mis datos son:</p>
<p> Nombre: <b>${nombre}</b></p>
<p> apellido: <b>${apellido}.</b></p>
<p style="font-size:20px;"> Telefono: <b>${telefono}.</b></p>
<p> a <b>${dia}</b> de <b>${mes}</b> del <b>${ano}</b></p>

`;
document.writeln(mostrar);