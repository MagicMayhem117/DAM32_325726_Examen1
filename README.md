# DAM32_325726_Examen1
Primer examen de la materia de Desarrollo de Aplicaciones Móviles


1. ¿Qué es React Native? 

React Native es un framework que nos permite desarrollar aplicaciones móviles de manera sencilla y ágil. Contiene una gran variedad de elementos y componentes indispensables y fundamentales para el desarrollo de aplicaciones, y utiliza JavaScript para su funcionalidad.

2. ¿Qué es una aplicación móvil?

Una aplicación móvil es un conjunto de software diseñado para ejecutarse en un dispositivo móvil, como un celular o una tablet. Cada uno ofrece algún tipo de servicio al usuario. Dos ejemplos que utilizo frecuentemente son:
 - WhatsApp: una aplicación que sirve para comunicar a distintos usuarios mediante mensajes te texto y video, y llamadas.
 - Spotify: es una aplicación que contiene en sí un catálogo de podcasts y música bajo demanda, los cuales pueden ser agrupados, guardados, y disfrutados.

3. Tipos de aplicaciones móviles 

Explica brevemente:
 - Aplicaciones nativas: son aplicaciones que fueron hechas directamente con el sistema operativo en mente. Cuenta con el mejor rendimiento, ya que puede depender de herramientas específicas para su SO nativa.
 - Aplicaciones híbridas: estas aplicaciones se desarrollan dentro de un contenedor, para luego ser desplegados en uno o varios sistemas operativos sin la necesidad de crear un sistema nativo para cada uno. Su desarrollo es más rápido, y es fácilmente escalable.
 - Aplicaciones web: una aplicación web es un sitio web que funciona como aplicación, y se puede descargar sin la necesidad de una tienda. Puede funcionar sin conexión al internet.

4. Componentes básicos de React Native 

Explica para qué sirve cada uno:
 - View: sirve como un contenedor para otros componentes. Permite dar un orden a los mismos, o también aplicar estilos a un grupo en particular, además de segmentar el display en áreas determinadas.
 - Text: es un componente para desplegar texto sencillo. Se le puede aplicar estilos, pero en sí solamente permite texto.
 - Image: muestra una imagen de las especificaciones dadas por el estilo y la fuente de la misma.
 - TextInput: es un componente de entrada sencilla, permite al usuario ingresar una cadena de texto para luego ser procesado dentro de la aplicación.

5. useState 

¿Qué es useState?
useState es una función de react que permite manejar, monitorear, y controlar los estados de uno o varios componentes. Se puede declarar con cualquier tipo de dato.

¿Para qué sirve?
Sirve para monitorear estados dentro de una aplicación. Estos estados pueden ser modificados por botones, otras funciones, o algún otro evento dentro del backend de la aplicación, y estas modificaciones pueden tener un efecto visual sobre otros componentes de la aplicación.

Escribe un ejemplo sencillo donde se utilice.
Un ejemplo sería un botón de "seguir" para una red social. Al ingresar a la página de perfil por primera vez, el botón deberá mostrar un texto como "seguir" para demostrar que actualmente no se sigue al perfil, y esto se refleja en el estado del elemento determinado. Al presionar el botón, el estado cambia, y por lo tanto el botón pasa a decir "dejar de seguir" o algo similar.
El código se vería algo así:

Declaración de la variable:
const [seguir, setSeguir] = useState("seguir");

Creación de la función que lo modifica:
const handleSeguir = () => {
    if seguir == "seguir" {
        setSeguir("siguiendo");
    } else {
        setSeguir("seguir");
    }
}

Botón que afecta al elemento:
<TouchableOpacity onPress={handleSeguir}>
    Elemento que se modifica:
    <Text>{seguir}</Text>
</TouchableOpacity>



6. Lógica en aplicaciones móviles 

a) ¿Por qué es importante usar estados en una app?
    Para poder registrar adecuadamente los cambios visuales que se deberían de tener dentro del funcionamiento correcto de la aplicación, y tomar en cuenta variables que solamente tienen estados finitos posibles.
b) ¿Qué pasaría si una app no tuviera estados dinámicos?
    Sería bastante rígido, y solamente sería capaz de ciertas acciones sencillas.
c) Menciona un ejemplo real donde usarías estados.
    En un ejemplo como YouTube, estados pueden ayudar a determinar cuáles videos ya se han visto, y cuáles son nuevos.