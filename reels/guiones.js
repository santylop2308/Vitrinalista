// b = pulsos de 0,6 s. *palabra = resaltada. tap = [pulso, x, y] en la pantalla de 380 px de ancho.
const Q=[['Hola, ¿precio?',.4],['¿Dónde quedan?',1.6],['¿A qué hora abren?',2.8],['¿Tienen domicilio?',4],['¿Hola? 👀',5.4]];
const REELS=[
{id:'01-mas-que-un-link',titulo:'Tu negocio merece más que un link de WhatsApp',end:'Pon todo en un solo lugar. Escríbeme',scenes:[
 {b:6,bg:'y',cap:'¿Tu negocio solo tiene *Instagram y *WhatsApp?',scr:['ig','pan']},
 {b:9,bg:'r',cap:'Tus clientes tienen que *preguntarte *todo',scr:['chat','pan',Q,'5 mensajes sin leer','Clientes'],pops:[.4,1.6,2.8,4,5.4],act:['salta']},
 {b:4,bg:'g',cap:'Con una página *ya_no',scr:['pan']},
 {b:12,bg:'g',cap:'Precios, horario y pedidos, las *24_horas',scr:['pan'],same:1,scroll:[[0,0],[1,427],[4,427],[5.4,735],[6.6,735],[8,1095]],tap:[10.4,190,330]}]},
{id:'02-barberia-parte-1',titulo:'Le hago la página a una barbería (parte 1)',end:'¿Tienes una barbería? Escríbeme',scenes:[
 {b:6,bg:'k',tag:'Parte 1',cap:'Le hago la página a *una_barbería',scr:['ig','barberia']},
 {b:6,bg:'k',tag:'Parte 1',cap:'Hoy solo tiene Instagram y *WhatsApp',scr:['ig','barberia'],same:1,zoom:[[0,1,15],[1.2,1.3,15],[6,1.34,15]]},
 {b:8,bg:'y',tag:'Parte 1',cap:'Primero: servicios y *precios_claros',scr:['barb','build'],scroll:[[0,0],[2.4,0],[3.6,397]],pops:[3.9,4.3,4.7,5.1]},
 {b:8,bg:'y',tag:'Parte 1',cap:'Después: fotos y *ubicación',scr:['barb','build'],same:1,scroll:[[0,397],[.6,690],[3.4,690],[4.6,1110]],pops:[1,1.4,1.8,2.2]},
 {b:8,bg:'r',tag:'Parte 1',cap:'Agendar toma *un_toque',scr:['barbcta'],tap:[4.6,190,455],act:['toca']}]},
{id:'03-tres-senales',titulo:'3 señales de que tu negocio necesita página',end:'¿Cuántas te pasan? Comenta o escríbeme',scenes:[
 {b:6,bg:'y',cap:'*3_señales de que tu negocio necesita página',scr:['ig','pan']},
 {b:9,bg:'r',tag:'Señal 1 de 3',cap:'Respondes lo *mismo todos los días',scr:['chat','pan',[['¿Precio?',.4],['Buenas, ¿precio?',1.5],['Precio porfa',2.6],['¿Qué precio tiene?',3.7],['Hola, precios?',4.8]],'5 mensajes sin leer','Clientes'],pops:[.4,1.5,2.6,3.7,4.8],act:['salta']},
 {b:9,bg:'b',tag:'Señal 2 de 3',cap:'Te buscan en Google y *no_apareces',scr:['search','panadería cerca de mí',[['Panadería Uno','4,6','a 400 m',bread.bola],['Pan y Punto','4,4','a 900 m',bread.torta]],'Tu negocio no aparece'],dings:[4],act:['seva',5.4]},
 {b:8,bg:'k',tag:'Señal 3 de 3',cap:'Si pierdes la cuenta, pierdes tu *vitrina',scr:['off'],tr:'pixel',act:['cae',4.4]}]},
{id:'04-espera-el-final',titulo:'Espera el final: la página que llena la taza',end:'¿Y si tu página fuera así? Escríbeme',scenes:[
 {b:3,bg:'y',cap:'Espera el *final',scr:['cafe'],size:150},
 {b:11,bg:'y',cap:'Baja la página y *se_llena la taza',scr:['cafe'],same:1,fill:'#5b2c12',act:['llena',[[1.4,0],[9.4,1]]]},
 {b:5,bg:'y',cap:'Al final, un botón para *pedir',scr:['cafe'],same:1,tap:[2.6,190,182],act:['toca']},
 {b:7,bg:'g',cap:'Un toque y *ya_te_escriben',scr:['chat',bread.cafe,[['Hola, quiero una bolsa de café molido para prensa. ¿Me lo envían hoy?',.8,1],['¡Claro! Sale a las 3 p. m. ¿Cuál es tu dirección?',3.4]],'en línea','Café de la Sierra'],pops:[.8],dings:[3.4]}]},
{id:'05-tres-mitos',titulo:'3 mitos sobre tener página web',end:'¿Cuál creías tú? Comenta o escríbeme',scenes:[
 {b:5,bg:'y',cap:'*3_mitos que te hacen perder clientes',size:190},
 {b:10,bg:'r',cap:'Hay páginas sencillas para negocios *pequeños',capAt:4.4,card:'<small>Mito 1</small><span class="st">“Una página es muy cara”</span>',leave:4,scr:['pan',1],phAt:4.2,enter:1},
 {b:11,bg:'b',cap:'Instagram es prestado. Tu página es *tuya',capAt:4.4,card:'<small>Mito 2</small><span class="st">“Con Instagram me basta”</span>',leave:4,scr:['pan'],phAt:4.2,enter:1,scroll:[[4,0],[6,427],[8,427],[10,735]]},
 {b:10,bg:'g',cap:'Basta con tus servicios y tu *WhatsApp',capAt:4.4,card:'<small>Mito 3</small><span class="st">“Es muy difícil”</span>',leave:4,scr:['pan',1],phAt:4.2,enter:1,scroll:[[4,0],[6.4,150]],tap:[8.2,190,384]}]},
{id:'06-cejas-parte-2',titulo:'Le hago la página a un salón de cejas (parte 2)',end:'¿Quieres la de tu salón? Escríbeme',scenes:[
 {b:6,bg:'p',tag:'Parte 2',cap:'4 cosas que tu página de *cejas necesita',scr:['lash']},
 {b:7,bg:'p',tag:'1 de 4',cap:'Servicios con *precio y duración',scr:['lash'],same:1,scroll:[[0,0],[1.2,385]]},
 {b:7,bg:'p',tag:'2 de 4',cap:'Fotos de *antes y *después',scr:['lash'],same:1,scroll:[[0,385],[1.2,722]]},
 {b:7,bg:'p',tag:'3 de 4',cap:'Reserva en *un_toque',scr:['lash'],same:1,scroll:[[0,722],[1.2,1162]],tap:[4,190,196],act:['toca']},
 {b:6,bg:'p',tag:'4 de 4',cap:'Ubicación y *horario',scr:['lash'],same:1,scroll:[[0,1162],[1.2,1350]]}]},
{id:'07-cinco-errores',titulo:'Le arreglo 5 errores a la portada de una página',end:'¿Cuántos tiene la tuya? Comenta o escríbeme',scenes:[
 {b:7,bg:'y',cap:'Esta página *pierde clientes por 5_errores',scr:['bad',[8.2,14.2,20.2,26.2,28.6]],nums:[{n:1,x:350,y:290,at:1.2},{n:2,x:110,y:462,at:1.7},{n:3,x:190,y:180,at:2.2},{n:4,x:345,y:62,at:2.7},{n:5,x:350,y:412,at:3.2}]},
 {b:6,bg:'r',tag:'Error 1',cap:'El título no dice *qué_vende',scr:['bad'],same:1,nums:[{n:1,x:350,y:290,at:0,off:1.2}],dings:[1.2]},
 {b:6,bg:'b',tag:'Error 2',cap:'El botón *no_se_ve',scr:['bad'],same:1,nums:[{n:2,x:110,y:462,at:0,off:1.2}],dings:[1.2],act:['aparece',1.3]},
 {b:6,bg:'g',tag:'Error 3',cap:'La foto no muestra *el_servicio',scr:['bad'],same:1,nums:[{n:3,x:190,y:180,at:0,off:1.2}],dings:[1.2]},
 {b:8,bg:'k',tag:'Errores 4 y 5',cap:'Mucho menú y un subtítulo *vacío',scr:['bad'],same:1,nums:[{n:4,x:345,y:62,at:0,off:1.2},{n:5,x:350,y:412,at:.3,off:3.6}],dings:[1.2,3.6],act:['llena',[[3.6,0],[4.3,1]]]},
 {b:5,bg:'y',cap:'Misma página. Ahora *sí_vende',scr:['bad'],same:1}]},
{id:'08-antes-de-pedir-cita',titulo:'Lo que un paciente revisa antes de pedir cita',end:'¿Tienes consultorio? Escríbeme',scenes:[
 {b:6,bg:'b',cap:'Antes de pedir cita, tu paciente *revisa_esto',scr:['dent']},
 {b:8,bg:'g',tag:'1 de 3',cap:'Quién lo va a *atender',scr:['dent'],same:1,scroll:[[0,0],[1.4,372]]},
 {b:8,bg:'y',tag:'2 de 3',cap:'Qué *tratamientos ofreces',scr:['dent'],same:1,scroll:[[0,372],[1.4,662]]},
 {b:9,bg:'r',tag:'3 de 3',cap:'Resultados y cómo *agendar',scr:['dent'],same:1,scroll:[[0,662],[1.4,1015]],tap:[5.6,190,280],act:['toca']},
 {b:5,bg:'k',cap:'Si no lo encuentra, *sigue *buscando',size:150}]}
];
