# Proceso de desarrollo - Pendulo

## 1. Punto de partida

El emprendimiento elegido fue **Pendulo**, una tienda de productos holisticos. La marca trabaja con cristales, velas, sahumerios y tambien propone una experiencia vinculada a la lectura de cartas.

Desde el comienzo se busco que la pagina no fuera una plantilla generica, sino que transmitiera una identidad calida, tranquila y espiritual. La web tenia que funcionar como vidriera de productos, como catalogo simple y como espacio para contactar o reservar una lectura.

## 2. Necesidad de la marca

Pendulo necesitaba comunicar:

- Que vende productos holisticos: cristales, velas y sahumerios.
- Que la marca esta relacionada con bienestar, armonia y rituales cotidianos.
- Que los productos pueden elegirse segun una intencion: energia, aroma o ambientacion.
- Que el usuario puede comprar productos o reservar una lectura de cartas.

El problema principal era ordenar la informacion. Si una persona entra a la pagina, tiene que entender rapido que ofrece Pendulo y que accion puede hacer: mirar categorias, ver productos, agregar al carrito o reservar una lectura.

## 3. Decisiones visuales

La estetica se trabajo con una paleta calida: crema, marron tierra y dorado. Estos colores ayudan a transmitir calma, cercania y una sensacion artesanal.

Se usaron dos tipografias:

- **Montserrat** para textos generales, porque es clara y facil de leer.
- **Cormorant Garamond** para titulos, porque aporta un estilo mas delicado y elegante.

Tambien se eligieron imagenes editadas de la marca para que la pagina tenga coherencia visual. Se reemplazaron fotos anteriores por imagenes especificas de velas, sahumerios y cristales.

## 4. Estructura final de la pagina

La pagina quedo organizada asi:

1. **Inicio**  
   Presenta la marca con el logo, un texto principal y una imagen fija de Pendulo. Al principio habia un carrusel, pero se decidio dejar una sola imagen porque era mas clara y fuerte visualmente.

2. **Categorias**  
   Se creo un carrusel con Bootstrap para mostrar las tres categorias principales: velas, sahumerios y cristales.

3. **Productos destacados**  
   Se muestran tres productos con imagen, descripcion, precio y boton para agregar al carrito.

4. **Reserva de lectura**  
   Se agrego una seccion inspirada en una referencia visual. Incluye una imagen de tarot y un formulario para reservar una lectura.

5. **Carrito**  
   Se hizo un carrito lateral con Bootstrap. Permite agregar productos, ver cantidades, calcular total, vaciar el carrito y finalizar compra de forma simulada.

6. **Footer**  
   Se dejo el logo transparente de la marca, datos generales y links de contacto.

## 5. Pedidos realizados y soluciones

### Adaptar la web a Pendulo

Primero se cambio el contenido para que hablara de una tienda holistica real, no de una web generica. Se escribieron textos relacionados con cristales, velas, sahumerios, bienestar y calma.

### Sacar funciones demasiado avanzadas

Se pidio evitar funciones avanzadas. Por eso se simplifico el comportamiento general y se dejo Bootstrap como herramienta principal para componentes como el carrusel y el panel lateral.

### Agregar formulario de cita

Se agrego una seccion para reservar una lectura, con campos simples: nombre, telefono, email, tipo de lectura, fecha, horario e intencion de consulta.

### Crear un carrito basico

Primero el carrito era solo visual, pero despues se pidio que al agregar productos realmente cambiara el total. Se resolvio con un JavaScript basico:

- agrega productos al carrito;
- suma cantidades si el producto ya existe;
- calcula el total;
- permite vaciar el carrito;
- muestra un mensaje al finalizar compra.

No usa base de datos, pagos reales ni funciones complejas.

### Quitar la categoria kit

Se elimino el producto "Kit inicio" porque no correspondia a las categorias principales. La pagina quedo enfocada en cristales, velas y sahumerios.

### Cambiar imagenes

Se reemplazaron las imagenes por fotos editadas dejadas en la carpeta del proyecto:

- `Cristal.png`
- `Velas.png`
- `sahumerio.png`

Tambien se uso una imagen principal de marca en el inicio y el logo transparente en el footer.

### Sacar secciones innecesarias

Se elimino una seccion de "compra guiada" porque quedaba repetida con la reserva de lectura y con las categorias.

### Simplificar textos

Se pidio que algunas partes no tuvieran tanto texto. Por eso las secciones quedaron mas limpias, por ejemplo:

- "Categorias"
- "Productos destacados"

sin parrafos explicativos debajo.

### Revisar coherencia y limpiar archivos

Se reviso el proyecto completo:

- se eliminaron imagenes que ya no se usaban;
- se eliminaron fuentes y archivos sobrantes;
- se limpio el CSS;
- se revisaron rutas de imagenes, CSS y JS;
- se reviso que no quedaran referencias antiguas como "kit";
- se dejo la estructura mas ordenada.

## 6. Uso de Bootstrap y responsive

La pagina usa Bootstrap para la estructura responsive y componentes principales:

- grilla (`container`, `row`, `col`);
- navbar responsive;
- carrusel de categorias;
- offcanvas del carrito;
- botones y formularios.

El CSS propio se mantuvo reducido. Solo se uso para identidad visual, imagenes, tipografias, formulario de lectura y carrito.

Tambien se agrego un `@media` para mejorar la visualizacion en pantallas chicas, ajustando alturas de imagenes y espaciados.

## 7. Resultado final

El resultado es una pagina web coherente con la marca Pendulo. La web presenta productos holisticos, organiza el catalogo por categorias, permite simular una compra con carrito basico y ofrece una reserva de lectura de cartas.

La pagina mantiene una relacion clara entre:

- la necesidad del cliente ficticio;
- la identidad visual de la marca;
- el contenido presentado;
- las funciones desarrolladas.

No se resolvio con una plantilla generica, sino con decisiones tomadas segun la actividad y la personalidad de Pendulo.
