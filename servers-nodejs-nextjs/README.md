## Node.js
### Pasos para ejecutar node.js:
1- Abrir powershell
2- Instalar node
3- Descargar mi archivo zip y descomprimir 
4- Abrir carpeta nodejs (Probablemente ya hizo los pasos anteriores)
5- Realizar comando node server.js
6- Deberia ver "http://localhost:3000", vaya a esa direccion
7- Vera "Hola, Mundo", otro subtitulo, un input, un boton y un link a mi linkedin

## Next.js
### Pasos a seguir para ejecutarlo
Prerequisito: Instalar next.js
1- Abrir la terminal de powershell en la carpeta "\tarea-nodejs-nextjs-Lucas-Blasco\nextjs\my-app"
2- Ejecutar "npm run dev"
3- Dirigirse a "http://localhost:3000", asegurese de haber finalizado el proceso de node.js porque tambien esta usando el puerto 3000

4- Deberia ver dos elementos:

 --Uno morado, en el cual puede usar el elemento input para ingresar personas y a la vez tambien puede ver su lista de personas.

 --Uno verde, donde podra ver personas sugeridas para meter a su circulo, las cuales segun mis fuentes deberian estarse renderizando del lado del servidor para facilitar el trabajo a la maquina del usuario

 # Etapas de trabajo:
 
 -Comence por familiarizarme un poco con PowerShell, configurar algunos comandos, probar otros y demas. Ya que yo solo habia programado en un entorno diferente en mi telefono celular con Termux (Que es una aplicacion para android que funciona como una consola de comandos de linux, en el cual realizaba las subidas de elementos con git, compilaciones y demas) y Acode, que es como vs code, pero no tan bueno

 -Luego, descargue node.js y con npm realice un comando para instalar next.js

 -Inicialice el proyecto de node, cree el archivo server.js y le meti un poco mas de funcionalidad con un boton e input statement

 -Luego de probarlo y ver que funcionaba pase a next.js, para el cual me apoye en copilot para que me guiara, ya que nunca habia usado next.js a pesar de haber hecho un curso de react.

 -Copilot me guio en los pasos de inicializar el proyecto y con ejenplos de resolucion

 -Una vez terminado y funcionando, decidi agregarle mas funcionalidad relacionada al SSR, al agregarlo cuando un usuario pide un refresh de personas

 -Todo este proceso incluyo un poco mas de tiempo revisando logs y haciendo un traceback para resolver cada error hasta que finalmente esta version funcionaba de forma correcta y sin bugs

 -Finalizando: Me puse a hacer la documentacion y una vez termine de escribir en este archivo voy a hacerlo un archivo zip de todo el proyecto para enviarlo, a la vez que voy a hacer un push request a git para guardarlo tambien en mi repo de script-projects en "https://github.com/LucmaxGM"