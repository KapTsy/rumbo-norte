// Historias: vives la escena, eliges qué decir y la otra persona reacciona a cómo suenas.
// n: turnos [línea, traducción, opciones]
// opción: [lo que dices, traducción, tono, reacción, traducción de la reacción, por qué]
// tono: 2 = suena natural, 1 = correcto pero de libro o incompleto, 0 = brusco, confuso o fuera de lugar
// fin: [final con poca confianza, final normal, final excelente]. {N} = nombre de quien estudia
const STORIES = [
{t:"La llegada",lugar:"Aeropuerto de Toronto, 6:40 a. m.",quien:"Oficial Reyes",em:"oficial",prop:"maleta",c:["#123a7c","#0a1c44"],
meta:"Pasar el control con calma y decir la verdad",
n:[
["Next! Good morning. Passport, please.","¡Siguiente! Buenos días. Pasaporte, por favor.",[
["Good morning. Here you go.","Buenos días. Aquí tiene.",2,"Thank you. Long flight?","Gracias. ¿Vuelo largo?","«Here you go» es lo que se dice al entregar algo."],
["Take my passport.","Tome mi pasaporte.",0,"Uh… okay. Just place it here, please.","Eh… bueno. Póngalo aquí, por favor.","«Take» solo suena a orden. Para entregar: «Here you go»."],
["Good morning, sir. This is my passport.","Buenos días, señor. Este es mi pasaporte.",1,"I'm a ma'am, but thanks. Let's see.","Soy señora, pero gracias. A ver.","La frase está bien. «Sir» es solo para hombres; si dudas, no lo uses."]]],
["What's the purpose of your visit?","¿Cuál es el motivo de su visita?",[
["We're visiting friends for three weeks.","Venimos a visitar a unos amigos por tres semanas.",2,"Nice. And where do your friends live?","Qué bien. ¿Y dónde viven sus amigos?","Corto, claro y con el tiempo incluido. Justo lo que quieren oír."],
["Tourism.","Turismo.",1,"Okay. For how long?","Bien. ¿Por cuánto tiempo?","Se entiende. Una frase completa evita que te pregunten más."],
["I don't know, we'll see.","No sé, vamos viendo.",0,"I'm going to need a clearer answer than that.","Voy a necesitar una respuesta más clara.","Con un oficial, la duda preocupa. Di el motivo real y el tiempo."]]],
["And where are you staying?","¿Y dónde se van a quedar?",[
["At my friend's place, on Bloor Street. I have the address here.","Donde un amigo, en Bloor Street. Aquí tengo la dirección.",2,"Perfect. That's a nice area.","Perfecto. Es una zona bonita.","«My friend's place» es la casa de un amigo. Tener la dirección lista da confianza."],
["In the house of my friend.","En la casa de mi amigo.",1,"Your friend's house, okay. Do you have the address?","La casa de su amigo, bien. ¿Tiene la dirección?","Se entiende. En inglés el dueño va antes: «my friend's house»."],
["Why do you ask?","¿Por qué pregunta?",0,"Because it's my job. The address, please.","Porque es mi trabajo. La dirección, por favor.","Suena a que escondes algo. Con autoridades, responde directo."]]],
["Are you bringing any food with you?","¿Trae comida?",[
["Just some coffee. It's sealed.","Solo café. Está sellado.",2,"Colombian coffee? Lucky friends.","¿Café colombiano? Qué suerte la de sus amigos.","Declararlo con naturalidad es lo mejor que puedes hacer."],
["No… well, yes. A little.","No… bueno, sí. Un poco.",0,"Which one is it?","¿Sí o no?","Contradecirse complica todo. Si traes algo, dilo de una vez."],
["Yes, I am bringing coffee in my suitcase.","Sí, traigo café en mi maleta.",1,"Is it sealed? Okay, that's fine.","¿Está sellado? Bueno, no hay problema.","Correcta. Más corto suena mejor: «Yeah, just some coffee»."]]],
["Sorry, could you step over to the — oh, never mind. The system's back.","Perdón, ¿podría pasar a la…? Ah, olvídelo. Ya volvió el sistema.",[
["No worries!","¡Tranquila!",2,"Thanks for your patience. Enjoy your stay, and welcome to Canada!","Gracias por la paciencia. ¡Disfrute su estadía y bienvenido a Canadá!","«Never mind» = olvídelo. Y «no worries» quita la tensión."],
["Where do I have to step?","¿A dónde tengo que pasar?",1,"Nowhere, you're all set. Welcome to Canada.","A ningún lado, ya está listo. Bienvenido a Canadá.","Se te escapó «never mind»: quiere decir que ya no hace falta."],
["What is the problem?","¿Cuál es el problema?",0,"There's no problem. You can go.","No hay ningún problema. Puede seguir.","Suena a reclamo. Más suave: «Is everything okay?»."]]]],
fin:["Pasaste, pero la oficial te hizo sudar. Con frases más completas será más fácil.","Pasaste sin problema. Sonaste claro y tranquilo.","La oficial sonrió y te recomendó un café del barrio. Sonaste como quien ya conoce el lugar."]},

{t:"El primer café",lugar:"Cafetería del barrio, 8:15 a. m.",quien:"Sam, barista",em:"barista",prop:"taza",c:["#8a3b1d","#3d1a2c"],
meta:"Pedir rápido y caerle bien a Sam",
n:[
["Morning! What can I get for you?","¡Buenas! ¿Qué te sirvo?",[
["Hey! Can I get a medium latte?","¡Hola! ¿Me das un latte mediano?",2,"You got it! Hot or iced?","¡Claro! ¿Caliente o frío?","«Can I get…» es la forma real de pedir."],
["I want a coffee.","Quiero un café.",0,"Okay… what kind?","Bueno… ¿de cuál?","«I want» suena a exigencia. Cambia a «Can I get…»."],
["I would like to order one coffee, please.","Me gustaría ordenar un café, por favor.",1,"Sure thing! What size?","¡Claro! ¿De qué tamaño?","Correcta y amable, pero suena a libro. Nadie en la fila habla así."]]],
["For here or to go?","¿Para aquí o para llevar?",[
["To go, please.","Para llevar, por favor.",2,"Cool. Can I get a name for the order?","Listo. ¿A nombre de quién?","Corto y perfecto."],
["To take away.","Para llevar.",1,"To go? Got it. Name for the order?","¿Para llevar? Listo. ¿A nombre de quién?","Es la forma británica. En Canadá y EE. UU.: «to go»."],
["Yes.","Sí.",0,"Ha, yes to which one?","Ja, ¿sí a cuál?","Te preguntan por dos opciones. Si no la oíste: «Sorry, what was that?»."]]],
["Sorry, how do you spell that? It's super loud in here.","Perdón, ¿cómo se deletrea? Hay mucho ruido.",[
["No worries, I'll spell it out for you.","Tranquilo, te lo deletreo.",2,"You're the best. Got it, {N}!","Eres lo máximo. ¡Listo, {N}!","«Spell it out» = deletrear. Practica tu nombre letra por letra."],
["It is written how it sounds.","Se escribe como suena.",0,"Uh… I'll just put a smiley face.","Eh… mejor pongo una carita feliz.","En inglés casi nada se escribe como suena. Siempre deletrea."],
["My name is {N}.","Mi nombre es {N}.",1,"Sorry, one more time? I'll give it a shot.","Perdón, ¿otra vez? Voy a intentarlo.","Pidió que lo deletrearas, no que lo repitieras."]]],
["That's five seventy-five. Whenever you're ready, just tap.","Son cinco setenta y cinco. Cuando quieras, acerca la tarjeta.",[
["Perfect, thanks. Is there a tip option?","Perfecto, gracias. ¿Hay opción de propina?",2,"Aw, yeah, it'll pop up on the screen. Thanks!","Ay, sí, sale en la pantalla. ¡Gracias!","«Tap» es acercar la tarjeta. Preguntar por la propina te gana amigos."],
["Tap? What is tap?","¿Tap? ¿Qué es tap?",1,"Just hold your card right here. There you go!","Acerca la tarjeta aquí. ¡Eso!","Preguntar está bien. Más natural: «Sorry, what do you mean by tap?»."],
["It is very expensive.","Es muy caro.",0,"Yeah… I don't make the prices.","Sí… yo no pongo los precios.","Sam no tiene la culpa. Ese comentario guárdalo para los amigos."]]],
["Here you go! So, are you new around here?","¡Aquí tienes! ¿Y eres nuevo por aquí?",[
["Yeah, just got here last week. Any tips?","Sí, llegué la semana pasada. ¿Algún consejo?",2,"Oh, tons! First one: get a real winter coat. See you tomorrow?","¡Uy, muchos! El primero: consigue un abrigo de verdad. ¿Nos vemos mañana?","Contar algo y devolver una pregunta: así empieza una amistad."],
["Yes.","Sí.",1,"Cool. Well, welcome!","Qué bien. ¡Bienvenido!","Correcto, pero cierra la charla. Agrega un dato o una pregunta."],
["Why?","¿Por qué?",0,"Oh, just… being friendly. Have a good one.","Ah, solo… era por ser amable. Que te vaya bien.","Es small talk, no un interrogatorio. Nadie espera tu historia completa."]]]],
fin:["Te llevaste el café, pero Sam no sabe si vas a volver.","Buen café y buena charla. Sam ya te reconoce.","Sam dibujó una hoja de arce en tu vaso y te presentó a su jefe. Ya tienes un lugar en el barrio."]},

{t:"El apartamento",lugar:"Un tercer piso con buena luz, 5:30 p. m.",quien:"Linda, la dueña",em:"casera",prop:"llave",c:["#0f6b63","#0b2f47"],
meta:"Que Linda te elija entre varios interesados",
n:[
["Hi! Come on in. Sorry about the mess in the hallway.","¡Hola! Sigue. Perdón por el desorden del pasillo.",[
["No worries at all. Thanks for showing us the place!","No hay problema. ¡Gracias por mostrarnos el apartamento!",2,"Of course! Feel free to look around.","¡Claro! Miren con confianza.","Agradecer primero marca el tono de toda la visita."],
["Yes, there is a lot of mess.","Sí, hay mucho desorden.",0,"Well… anyway, this is the kitchen.","Bueno… en fin, esta es la cocina.","Cuando alguien se disculpa por el desorden, se responde «no worries»."],
["It is okay.","Está bien.",1,"So, this is the living room.","Bueno, esta es la sala.","Correcta, pero fría. Con «No worries at all» suenas cercano."]]],
["It's nineteen hundred a month. What do you think?","Son mil novecientos al mes. ¿Qué opinan?",[
["It's a great place. Are utilities included?","Está muy bueno. ¿Incluye los servicios?",2,"Heat and water, yes. You'd pay for hydro and internet.","Calefacción y agua, sí. Ustedes pagarían la luz y el internet.","Primero algo positivo y luego la pregunta importante."],
["Nineteen hundred? Is it nineteen thousand?","¿Mil novecientos? ¿Diecinueve mil?",1,"Ha, no! One thousand nine hundred.","¡Ja, no! Mil novecientos.","«Nineteen hundred» = 1.900. Confirmar es mejor que asustarse."],
["It is too much. Make it cheaper.","Es demasiado. Hágalo más barato.",0,"The price is what it is, I'm afraid.","Me temo que el precio es ese.","Una orden cierra puertas. Prueba: «Is there any wiggle room on the price?»."]]],
["Do you have any rental history here in Canada?","¿Tienen historial de arriendo aquí en Canadá?",[
["Not yet, we just moved. But we can show proof of income and references.","Todavía no, acabamos de llegar. Pero podemos mostrar ingresos y referencias.",2,"I appreciate the honesty. That works for me.","Agradezco la honestidad. Eso me sirve.","Dijiste la verdad y ofreciste una solución en la misma frase."],
["No, we don't have.","No, no tenemos.",0,"Hmm. That makes it a bit tricky.","Mmm. Eso lo complica un poco.","Falta «any» o «one», y sobre todo falta ofrecer otra cosa."],
["No, because we are new in the country.","No, porque somos nuevos en el país.",1,"I see. Do you have anything else you could show me?","Entiendo. ¿Tienen algo más para mostrarme?","Bien explicado. Adelántate y ofrece referencias."]]],
["There's another couple coming at six, just so you know.","Les cuento que a las seis viene otra pareja.",[
["Got it. We really like it. What would it take to apply today?","Entendido. Nos gusta mucho. ¿Qué necesitamos para aplicar hoy?",2,"I like that! Just this form and a copy of your ID.","¡Me gusta eso! Solo este formulario y una copia de su documento.","Muestras interés y pides el siguiente paso sin rogar."],
["Please, don't give it to them!","¡Por favor, no se lo dé a ellos!",0,"I… have to be fair to everyone.","Yo… tengo que ser justa con todos.","Suena desesperado y la pone incómoda."],
["Okay. We will think about it.","Bueno. Lo vamos a pensar.",1,"Sure, but don't wait too long.","Claro, pero no se demoren.","Correcto, pero si te gustó, dilo. Aquí todo se mueve rápido."]]],
["One last thing: are you okay with no smoking inside?","Una última cosa: ¿están de acuerdo con no fumar adentro?",[
["Absolutely. We don't smoke anyway.","Por supuesto. Igual no fumamos.",2,"Wonderful. I have a good feeling about you two.","Maravilloso. Ustedes me dan buena espina.","«Absolutely» es un sí con ganas. «Anyway» = de todas formas."],
["Yes, it's okay, no smoking.","Sí, está bien, sin fumar.",1,"Great, thank you.","Muy bien, gracias.","Se entiende perfecto. Con «Absolutely» suena más seguro."],
["Sometimes only.","A veces solamente.",0,"Sometimes? Hmm. I'll have to get back to you.","¿A veces? Mmm. Les tendré que avisar.","Si no fumas, dilo claro. Una respuesta a medias deja dudas."]]]],
fin:["Linda eligió a la otra pareja. No pasa nada: ya sabes qué decir en la próxima visita.","Linda los llamó al otro día: el apartamento es suyo.","Linda canceló la otra visita y les dejó las llaves antes de lo previsto."]},

{t:"La entrevista",lugar:"Oficina en el centro, 10:00 a. m.",quien:"Rachel, gerente",em:"jefa",prop:"edificio",c:["#5a2fb0","#1f1a5c"],
meta:"Conseguir el trabajo sin fingir ser otro",
n:[
["Hi, {N}! Did you find the place okay?","¡Hola, {N}! ¿Llegaste bien?",[
["I did, thanks! It's a beautiful office.","Sí, ¡gracias! Es una oficina muy bonita.",2,"Oh, thank you! We just moved in.","¡Ay, gracias! Nos acabamos de pasar.","Es small talk: responde y agrega algo amable."],
["Yes, I found it.","Sí, la encontré.",1,"Good, good. Have a seat.","Muy bien. Siéntate.","Correcto. Una frase más rompe el hielo."],
["No, it was very difficult and I got lost.","No, fue muy difícil y me perdí.",0,"Oh… sorry to hear that. Let's get started.","Ay… qué pena. Empecemos.","No preguntan por el mapa. Quieren que te sientas cómodo."]]],
["So, tell me a little about yourself.","Cuéntame un poco de ti.",[
["Sure. I've worked with people for years, and I love solving problems. Last year, for example…","Claro. He trabajado con gente por años y me encanta resolver problemas. El año pasado, por ejemplo…",2,"I love that you're giving me an example already.","Me encanta que ya me des un ejemplo.","Experiencia, fortaleza y ejemplo. Esa es la fórmula."],
["My name is {N}, I am from Colombia and I have two brothers.","Me llamo {N}, soy de Colombia y tengo dos hermanos.",1,"Nice! And what about your work experience?","¡Qué bien! ¿Y tu experiencia laboral?","Eso es para una clase. En la entrevista habla de lo que sabes hacer."],
["What do you want to know?","¿Qué quiere saber?",0,"Well… whatever you think is relevant.","Bueno… lo que creas importante.","Suena a la defensiva. Lleva tu respuesta de un minuto preparada."]]],
["How would you describe your English?","¿Cómo describirías tu inglés?",[
["It's a work in progress, but I use it every day and I'm not afraid to ask.","Va en proceso, pero lo uso todos los días y no me da pena preguntar.",2,"That's honestly the best answer I've heard.","De verdad es la mejor respuesta que he oído.","Honesto, positivo y con acción."],
["My English is very bad, sorry.","Mi inglés es muy malo, perdón.",0,"Oh, don't say that! We're having a conversation, aren't we?","¡No digas eso! Estamos conversando, ¿o no?","Nunca te hundas en una entrevista. Es falso: la estás entendiendo."],
["It is intermediate level.","Es de nivel intermedio.",1,"Okay, good to know.","Bien, bueno saberlo.","Es verdad, pero no vende. Cuenta cómo lo estás mejorando."]]],
["What are your salary expectations?","¿Cuál es tu aspiración salarial?",[
["Based on what I've seen, around twenty-three an hour. But I'm open to discussing it.","Según lo que he visto, unos veintitrés la hora. Pero estoy abierto a hablarlo.",2,"That's right in our range.","Está justo en nuestro rango.","Diste una cifra, una razón y flexibilidad."],
["Whatever you want to pay me.","Lo que me quiera pagar.",0,"Hmm. I'd rather hear a number from you.","Mmm. Prefiero que me des un número.","Parece humildad, pero te resta valor. Investiga antes."],
["I need to earn good money.","Necesito ganar buen dinero.",1,"Don't we all! Do you have a number in mind?","¡Como todos! ¿Tienes un número en mente?","Entendible. Falta la cifra."]]],
["Do you have any questions for me?","¿Tienes preguntas para mí?",[
["Yes! What does a typical day look like here?","¡Sí! ¿Cómo es un día normal aquí?",2,"Great question. Actually, let me show you around.","Muy buena pregunta. Es más, ven te muestro.","Siempre lleva una pregunta. Muestra que ya te imaginas ahí."],
["No, everything is clear.","No, todo está claro.",1,"Alright. We'll be in touch.","Bueno. Estaremos en contacto.","Correcto, pero pierdes la última oportunidad de brillar."],
["When do I get vacations?","¿Cuándo me dan vacaciones?",0,"Ha… let's take it one step at a time.","Ja… vamos paso a paso.","Es una duda válida, pero para después de la oferta."]]]],
fin:["No te llamaron esta vez. Repite la escena y prueba otras respuestas: practicar aquí es gratis.","Te llamaron para una segunda entrevista.","Rachel te presentó al equipo ese mismo día. Empiezas el lunes."]},

{t:"El primer día",lugar:"La oficina, 9:02 a. m.",quien:"Marcus, tu compañero",em:"colega",prop:"cohete",c:["#1463c9","#142a66"],
meta:"Sobrevivir al primer día y pedir ayuda sin pena",
n:[
["Hey, you must be {N}! I'm Marcus. How's it going?","¡Hola, tú debes ser {N}! Soy Marcus. ¿Cómo va todo?",[
["Good, good! A little nervous, to be honest.","¡Bien! Un poco nervioso, la verdad.",2,"Ha, totally normal. I spilled coffee on the boss my first day.","Ja, es normal. Yo le derramé café al jefe mi primer día.","Mostrar algo real de ti crea conexión al instante."],
["I am fine, thank you, and you?","Estoy bien, gracias, ¿y tú?",1,"Doing great, thanks for asking!","¡Muy bien, gracias por preguntar!","Correctísima y de libro. «Good, you?» suena más como ellos."],
["It is going to where?","¿Va para dónde?",0,"Ha! No, I mean, how are you?","¡Ja! No, digo que cómo estás.","«How's it going?» = ¿cómo vas? No se traduce palabra por palabra."]]],
["Can you hop on a quick call at ten? Just to touch base.","¿Te puedes conectar a una llamada corta a las diez? Solo para ponernos al día.",[
["Sure, no problem. Where do I join?","Claro, sin problema. ¿Dónde me conecto?",2,"I'll send you the link right now.","Ya te mando el enlace.","«Hop on a call» = conectarse. «Touch base» = ponerse al día."],
["What base?","¿Qué base?",1,"Oh! It just means a quick chat.","¡Ah! Solo quiere decir una charla corta.","Preguntar está perfecto. Más natural: «What do you mean by touch base?»."],
["I can't jump.","No puedo saltar.",0,"Wait, what? No jumping, I promise!","¿Qué? ¡Sin saltos, te lo juro!","«Hop on» no es saltar aquí. Si algo suena raro, pregunta."]]],
["Oh, and could you send this file to Priya by EOD?","Ah, ¿y le puedes mandar este archivo a Priya antes de que acabe el día?",[
["Got it. By the end of the day, right?","Listo. Antes de terminar el día, ¿cierto?",2,"Exactly. You're quick!","Exacto. ¡Eres rápido!","Repetir con tus palabras confirma y evita errores."],
["Yes, yes, okay.","Sí, sí, bueno.",0,"…You know what EOD means, right?","…Sabes qué es EOD, ¿cierto?","Decir que sí sin entender es el error más caro. EOD = end of day."],
["Sorry, what does EOD mean?","Perdón, ¿qué quiere decir EOD?",2,"End of day! Good question, we use way too many acronyms.","¡Fin del día! Buena pregunta, usamos demasiadas siglas.","Preguntar a tiempo es de profesionales."]]],
["Uh-oh. The printer's acting up again.","Uy. La impresora volvió a fallar.",[
["Want me to take a look?","¿Quieres que le eche un ojo?",2,"Would you? You're a lifesaver.","¿En serio? Me salvas la vida.","Ofrecer ayuda el primer día vale oro."],
["It is not my problem.","No es mi problema.",0,"Uh… right. Okay.","Eh… claro. Bueno.","Aunque sea cierto, suena muy mal. Mejor: «Should we call IT?»."],
["The printer is acting? Like in a movie?","¿La impresora está actuando? ¿Como en una película?",1,"Ha! No, it means it's not working right.","¡Ja! No, es que no está funcionando bien.","«Acting up» = fallando. Lo tomaste con humor y eso ayuda."]]],
["A few of us are grabbing lunch. You in?","Unos vamos a almorzar. ¿Te apuntas?",[
["I'm in! Thanks for the invite.","¡Me apunto! Gracias por invitarme.",2,"Awesome. There's a taco place you need to judge for us.","Genial. Hay un sitio de tacos que tienes que calificarnos.","«I'm in» = me apunto. Di que sí los primeros días."],
["In where?","¿Adentro de dónde?",1,"Lunch! Do you wanna come with us?","¡El almuerzo! ¿Quieres venir?","«You in?» = ¿te apuntas? No habla de un lugar."],
["No, I brought my food.","No, traje mi comida.",0,"Oh, okay. Maybe next time.","Ah, bueno. Será la próxima.","Suena a que no quieres. Prueba: «I brought lunch, but I'll join you!»."]]]],
fin:["Fue un día largo y te quedaste con dudas. Mañana pregunta sin miedo.","Buen primer día. Marcus ya te guarda puesto en el almuerzo.","Marcus le dijo a Rachel que contrataron a la persona correcta."]},

{t:"Algo no anda bien",lugar:"Clínica sin cita, 7:20 p. m.",quien:"Dra. Chen",em:"doctora",prop:"hospital",c:["#0c7f8f","#0d2c55"],
meta:"Explicar qué sientes para que te entiendan bien",
n:[
["Hi there. So, what brings you in tonight?","Hola. ¿Qué te trae por aquí esta noche?",[
["I've had a sore throat and a fever since Monday.","Tengo dolor de garganta y fiebre desde el lunes.",2,"Okay, since Monday. Let's take a look.","Bien, desde el lunes. Vamos a revisar.","Síntoma y desde cuándo: lo primero que necesita saber."],
["The bus.","El bus.",0,"Ha! I meant, why are you here tonight?","¡Ja! Quise decir por qué vienes hoy.","«What brings you in?» = ¿cuál es el motivo de la visita?"],
["I have pain here.","Me duele aquí.",1,"In your throat? When did it start?","¿En la garganta? ¿Cuándo empezó?","Señalar ayuda mucho. Agrega desde cuándo."]]],
["How bad is the pain, from one to ten?","¿Qué tan fuerte es el dolor, de uno a diez?",[
["I'd say about a six. It's worse when I swallow.","Diría que un seis. Empeora al tragar.",2,"That's really helpful, thank you.","Eso ayuda mucho, gracias.","Número y cuándo empeora: descripción perfecta."],
["Very bad, very bad.","Muy fuerte, muy fuerte.",1,"Okay. If you had to pick a number?","Bien. ¿Si tuvieras que dar un número?","Se entiende, pero usan la escala para comparar después."],
["Ten! I am dying!","¡Diez! ¡Me muero!",0,"Alright, but you're smiling. Let's be honest here.","Bueno, pero estás sonriendo. Seamos sinceros.","Exagerar puede confundir el diagnóstico. Sé exacto."]]],
["Are you allergic to anything? Are you taking any medication?","¿Eres alérgico a algo? ¿Tomas algún medicamento?",[
["No allergies that I know of. I just took something for the fever this morning.","Ninguna alergia que yo sepa. Solo tomé algo para la fiebre esta mañana.",2,"Good. Do you remember what it was called?","Bien. ¿Recuerdas cómo se llamaba?","Respondiste las dos preguntas. En la vida real, di siempre el nombre exacto."],
["No.","No.",1,"No to both? No allergies and no medication?","¿No a las dos? ¿Ni alergias ni medicamentos?","Eran dos preguntas. En salud, contesta cada una por separado."],
["I don't understand, but it's fine.","No entiendo, pero no importa.",0,"It does matter. Let me say it in another way.","Sí importa. Te lo digo de otra forma.","En salud nunca dejes pasar algo que no entendiste. Puedes pedir un intérprete."]]],
["I'm going to run a quick test, just to be on the safe side.","Voy a hacer un examen rápido, solo por precaución.",[
["Sounds good. How long does it take?","Me parece bien. ¿Cuánto se demora?",2,"About ten minutes. You can wait right here.","Unos diez minutos. Puedes esperar aquí.","«Just to be on the safe side» = por si acaso."],
["What side?","¿Qué lado?",1,"Oh, it's just an expression. It means to be sure.","Ah, es una expresión. Quiere decir para estar seguros.","Bien por preguntar. No habla de un lado del cuerpo."],
["Is it that serious?","¿Es así de grave?",1,"Not at all. It's just a precaution.","Para nada. Es solo precaución.","Pregunta válida. La frase quería tranquilizarte."]]],
["Good news: it's nothing serious. Take it easy for a couple of days.","Buenas noticias: no es nada grave. Descansa un par de días.",[
["That's a relief. When should I come back if it doesn't get better?","Qué alivio. ¿Cuándo debo volver si no mejoro?",2,"Great question. If the fever isn't gone in two days, come right back.","Muy buena pregunta. Si la fiebre no se va en dos días, vuelve de inmediato.","Siempre sal sabiendo qué hacer si no mejoras."],
["Okay, thank you, doctor.","Bueno, gracias, doctora.",1,"You're welcome. Feel better!","Con gusto. ¡Que te mejores!","Amable. Te faltó preguntar cuándo volver."],
["Take what?","¿Tomar qué?",0,"Nothing! Take it easy means rest.","¡Nada! «Take it easy» es descansar.","«Take it easy» = tómalo con calma. No es una medicina."]]]],
fin:["Te atendieron bien, pero saliste con dudas. En salud, pregunta hasta entender.","Todo claro. La doctora entendió qué tenías y qué hacer.","La doctora te felicitó por explicarte tan bien. Sales tranquilo y con un plan."]},

{t:"La calefacción",lugar:"Tu apartamento, −18 °C afuera",quien:"Greg, administrador",em:"tecnico",prop:"frio",c:["#2d6fa8","#0f2342"],
meta:"Que lo arreglen hoy, con firmeza y sin pelear",
n:[
["Yeah, this is Greg.","Sí, habla Greg.",[
["Hi Greg, it's {N} from unit 304. The heat isn't working.","Hola, Greg, habla {N} del 304. La calefacción no funciona.",2,"Oh boy. Since when?","Uy. ¿Desde cuándo?","Quién eres, de dónde llamas y qué pasa: todo en una frase."],
["Hello, I have a problem.","Hola, tengo un problema.",1,"Okay… who's this?","Bueno… ¿quién habla?","Al teléfono, di primero quién eres y de qué apartamento."],
["Fix my heat now!","¡Arregle mi calefacción ya!",0,"Whoa, easy. Who am I talking to?","Epa, calma. ¿Con quién hablo?","Tienes razón en molestarte, pero así Greg se pone a la defensiva."]]],
["I'm pretty swamped today. Can it wait till Thursday?","Hoy estoy tapado. ¿Puede esperar hasta el jueves?",[
["I get that, but it's minus eighteen. It really can't wait.","Te entiendo, pero estamos a menos dieciocho. De verdad no da espera.",2,"Yeah, no, you're right. That's not safe.","No, sí, tienes razón. Eso no es seguro.","Reconociste su situación y te mantuviste firme."],
["Okay, Thursday.","Bueno, el jueves.",0,"Great, thanks for understanding.","Genial, gracias por entender.","Demasiado amable. En invierno la calefacción es urgente: insiste."],
["No, it can't. It is very cold.","No, no puede. Hace mucho frío.",1,"How cold is it in there?","¿Qué tanto frío hace ahí?","Bien por no ceder. Un dato concreto convence más."]]],
["Let me see if I can get someone out there tonight.","Déjame ver si consigo a alguien para esta noche.",[
["I'd really appreciate that. What time should I expect them?","Te lo agradecería mucho. ¿A qué hora los espero?",2,"Between seven and eight. I'll text you.","Entre siete y ocho. Te escribo.","Agradeces y al mismo tiempo pides un compromiso."],
["Okay, I will wait.","Bueno, espero.",1,"Alright, sit tight.","Listo, aguanta ahí.","Correcto. Pide una hora para que no quede en el aire."],
["Out there? No, inside my apartment.","¿Afuera? No, dentro de mi apartamento.",0,"Ha, I mean to your place.","Ja, me refiero a tu casa.","«Out there» = hasta donde estás. No es la calle."]]],
["In the meantime, do you have a space heater or something?","Mientras tanto, ¿tienes un calentador portátil o algo?",[
["No, I don't. Is there one I could borrow?","No, no tengo. ¿Hay alguno que me puedas prestar?",2,"Yeah, I've got one in the office. Come grab it.","Sí, tengo uno en la oficina. Ven por él.","Borrow = pedir prestado. Pediste la solución con naturalidad."],
["A heater for the space?","¿Un calentador para el espacio?",1,"Ha, no, a small one you plug in.","Ja, no, uno pequeño que se enchufa.","«Space heater» = calentador portátil. Nada espacial."],
["That's your job, not mine.","Ese es tu trabajo, no el mío.",0,"I'm trying to help here.","Estoy tratando de ayudar.","Iba a ayudarte. No conviertas en enemigo a quien tiene la llave."]]],
["Okay, they're on their way. Anything else?","Listo, ya van en camino. ¿Algo más?",[
["That's it. Could you send me that in an email, just so we have it in writing?","Eso es todo. ¿Me lo puedes mandar por correo, para tenerlo por escrito?",2,"Smart. Sure, I'll do that right now.","Bien pensado. Claro, ya lo hago.","Todo reclamo de arriendo debe quedar por escrito."],
["No, thank you, Greg.","No, gracias, Greg.",1,"Stay warm!","¡Abrígate!","Amable. Te faltó pedirlo por escrito."],
["Finally!","¡Por fin!",0,"…You're welcome.","…De nada.","Suena a queja. Un «thanks for sorting this out» cierra mejor."]]]],
fin:["Pasaste la noche con tres cobijas. La próxima, insiste con datos y pide hora.","Llegaron a las ocho y la calefacción volvió.","Greg te prestó un calentador, llegó en una hora y te dio su número directo."]},

{t:"La cena",lugar:"Casa de Chris, sábado, 6:00 p. m.",quien:"Chris, tu amigo",em:"amigo",prop:"olla",c:["#a3381f","#4a1650"],
meta:"Disfrutar la noche y contar tu historia",
n:[
["Hey, you made it! Come on in!","¡Hola, llegaste! ¡Sigue!",[
["Thanks for having us! Should I take my shoes off?","¡Gracias por invitarnos! ¿Me quito los zapatos?",2,"Yes, please! You're a real Canadian already.","¡Sí, por favor! Ya eres todo un canadiense.","En muchas casas de Canadá se quitan los zapatos. Preguntar encanta."],
["I made what?","¿Que hice qué?",1,"Ha! I mean, you're here! Welcome!","¡Ja! Que llegaste. ¡Bienvenido!","«You made it» = lograste llegar."],
["Yes. Where is the food?","Sí. ¿Dónde está la comida?",0,"Wow, okay. Hungry, I guess!","Vaya, bueno. ¡Hay hambre, parece!","Con mucha confianza sería chiste. Primero saluda y agradece."]]],
["Oh my God, what is this? It smells amazing.","¡Dios mío! ¿Qué es esto? Huele increíble.",[
["They're empanadas. It's my mom's recipe. You've gotta try the sauce.","Son empanadas. Receta de mi mamá. Tienes que probar la salsa.",2,"Your mom's recipe? Okay, I'm having three.","¿Receta de tu mamá? Bueno, me como tres.","Un detalle personal convierte la comida en historia."],
["It is a Colombian food.","Es una comida colombiana.",1,"Cool! What's in it?","¡Qué bien! ¿Qué lleva?","Correcto. Dile el nombre y qué tiene de especial."],
["It's nothing, it's not very good.","No es nada, no está muy bueno.",0,"Are you kidding? It looks incredible.","¿Bromeas? Se ve increíble.","La modestia exagerada incomoda. Acepta el halago: «Thanks! I hope you like it»."]]],
["So how did you two end up in Canada?","¿Y cómo terminaron en Canadá?",[
["Long story short, we wanted a fresh start. And honestly, it's been worth it.","En resumen, queríamos empezar de nuevo. Y la verdad, ha valido la pena.",2,"That's so brave. I've never lived more than an hour from my mom.","Qué valientes. Yo nunca he vivido a más de una hora de mi mamá.","«Long story short» resume sin aburrir, y diste tu opinión."],
["By plane.","En avión.",1,"Ha! Good one. But seriously, why Canada?","¡Ja! Muy buena. Pero en serio, ¿por qué Canadá?","Como chiste funciona. «How did you end up…» pregunta por tu historia."],
["It is a very long story, you will not understand.","Es una historia muy larga, no entenderías.",0,"Oh. Okay, no pressure.","Ah. Bueno, sin presión.","Suena cortante. Si no quieres contar: «That's a story for another day!»."]]],
["Don't you miss home, though?","¿Pero no extrañan su casa?",[
["All the time. Especially the food and my family. But this helps.","Todo el tiempo. Sobre todo la comida y mi familia. Pero esto ayuda.",2,"Aw, come here. You always have a place at this table.","Ay, ven acá. Aquí siempre tienen un puesto en la mesa.","Hablar de lo que sientes, con palabras simples, es hablar bien."],
["No.","No.",0,"Really? Not even a little?","¿De verdad? ¿Ni un poquito?","Un «no» seco cierra la puerta justo cuando te la abren."],
["Yes, I miss my home very much.","Sí, extraño mucho mi casa.",1,"I can only imagine.","Me lo puedo imaginar.","Bonita y correcta. Un detalle la haría inolvidable."]]],
["We're doing this again next month. Your place?","El próximo mes repetimos. ¿En su casa?",[
["Deal! But I'm warning you: there will be dancing.","¡Hecho! Pero te advierto: va a haber baile.",2,"I have two left feet, but count me in!","Tengo dos pies izquierdos, ¡pero cuenta conmigo!","Aceptaste con humor y personalidad. Eso ya no es traducir: es hablar."],
["Yes, you can come to my house.","Sí, puedes venir a mi casa.",1,"Awesome! I'll bring dessert.","¡Genial! Yo llevo el postre.","Correcto. Con «Deal!» o «I'd love that!» suena la emoción."],
["My house is very small.","Mi casa es muy pequeña.",0,"Oh, no worries, we can do it here again.","Ah, tranquilo, repetimos aquí.","Lo tomaron como un no. Prueba: «It's tiny, but you're welcome!»."]]]],
fin:["La pasaste bien, aunque te quedaste callado varias veces. La próxima, cuenta algo tuyo.","Gran noche. Ya tienes amigos en la ciudad.","Al despedirse, Chris te dijo: «I forgot English isn't your first language». Hace un mes te daba miedo pedir un café."]}
];
