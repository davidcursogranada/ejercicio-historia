/*Crea tu propia historia interactiva
Construir una pequeña historia en la que los personajes, los lugares,  los objetos, etc sean variables. Así, si cambiáis el valor de la variable, la historia cambiará automáticamente.
Instrucciones:
Piensa en una historia corta y sencilla. Por ejemplo, la historia de un mago que encuentra un tesoro en un bosque.
Ahora, identifica los elementos de tu historia que pueden ser variables. Algunos ejemplos: el nombre del personaje principal, el lugar donde ocurre la historia, el objeto que el personaje encuentra, y un sentimiento que experimente.
Declara todas esas variables usando let y u
n const, asignándoles un valor utilizando la función prompt() para solicitarlo al usuario.
Ahora, es el momento de usar la concatenación. Construye una variable que una todas las variables que has creado con la forma más moderna de hacerlo que es con el backtick (`) y el signo de dólar.
. Una vez que la historia esté lista y la hayas visto en la página, recarga la página para que se te soliciten nuevos valores y veas cómo la historia cambia por completo.*/ 


let nombre; let clase;  let arma; let vicio; let historia; let lugar; let descripcion;
lugar=prompt("donde estás?")
nombre=prompt("escribe tu puto nombre");
clase =prompt("escribe tu puto clase");
 const raza=prompt("elige tu puta raza QUE NO PODRÁS CAMBIAR");
arma=prompt("elige tu arma");
vicio=prompt("que vicio tienes guarrillo?");

descripcion=` <h2>Eres un  ${raza} ${clase} llamado ${nombre}, tus padres murieron tragicamente en la guerra de los olores fuertes del 36, tienes un terrible secreto y es que te gusta demasiado ${vicio}</h2>`;
historia=`<p style="background-image: url('fondo.png'); background-size: cover; padding: 20px; color: white; font-family: Arial, sans-serif; border-radius: 10px;"> Estabas tranquilamente en ${lugar} mientras te dabas una vuelta, cuando de repente te ataca  un yonki de maná, le atacas con tu ${arma} y consigues derrotarlo... lamentablemente no hay presupuesto para mas y mueres de forma ridicula  azotado con una toalla mojada hasta tu fallecimiento`;

document.write(descripcion);
document.write(historia);