/* ==========================================================
   js/data-es-irreg.js
   Ejercicio de español: verbos irregulares importantes
   en presente de indicativo (ser, estar, ir, tener, hacer,
   decir, poder, querer, venir, saber, ver, dar, poner, salir,
   traer, oír, conocer, pedir, dormir, ...), mezclados, más
   frases con dos huecos.
========================================================== */

const spanishIrregulares = {

    language: "es-irreg",

    title: "Verbos irregulares (presente)",

    description:
        "Completa el texto con la forma correcta del verbo irregular en presente.",

    ui: {

        check: "✓ Comprobar",

        solution: "📖 Soluciones",

        reset: "🔄 Reiniciar"

    },

    labels: {

        signal: "💡 Indicador",

        tense: "💡 Regla",

        formation: "💡 Ejemplo"

    },

    messages: {

        perfect: "🏆 ¡Perfecto! ¡Excelente trabajo!",

        good: "👏 ¡Muy bien!",

        ok: "👍 Buen trabajo. Sigue practicando.",

        tryAgain: "📚 Sigue practicando.",

        solutionsShown:
            "Se han mostrado las soluciones."

    },

    story: [

{
before:"Yo ",
after:" de casa a las ocho.",
verb:"salir",
answer:"salgo",
signal:"yo",
tense:"Irregular en 'yo' (-go)",
formation:"salgo, sales, sale, salimos, salís, salen"
},

{
before:"Ellos ",
after:" al fútbol los domingos.",
verb:"jugar",
answer:"juegan",
signal:"ellos",
tense:"Cambio de raíz u → ue",
formation:"juego, juegas, juega, jugamos, jugáis, juegan"
},

{
before:"Yo ",
after:" la mesa antes de comer.",
verb:"poner",
answer:"pongo",
signal:"yo",
tense:"Irregular en 'yo' (-go)",
formation:"pongo, pones, pone, ponemos, ponéis, ponen"
},

{
before:"Yo no ",
after:" el problema.",
verb:"entender",
answer:"entiendo",
signal:"yo",
tense:"Cambio de raíz e → ie",
formation:"entiendo, entiendes, entiende, entendemos, entendéis, entienden"
},

{
before:"Nosotros ",
after:" hambre.",
verb:"tener",
answer:"tenemos",
signal:"nosotros (sin cambio de raíz)",
tense:"-go + cambio e → ie",
formation:"tengo, tienes, tiene, tenemos, tenéis, tienen"
},

{
before:"Cuando yo ",
mid:" de casa, ",
after:" a mis vecinos.",
verb:"salir / ver",
answer:"salgo",
answer2:"veo",
signal:"yo + yo",
tense:"-go  /  solo en 'yo'",
formation:"salgo / veo"
},

{
before:"Ella ",
after:" su casa a los invitados.",
verb:"mostrar",
answer:"muestra",
signal:"ella",
tense:"Cambio de raíz o → ue",
formation:"muestro, muestras, muestra, mostramos, mostráis, muestran"
},

{
before:"Yo ",
mid:" dos perros y ",
after:" un gato.",
verb:"tener / querer",
answer:"tengo",
answer2:"quiero",
signal:"yo + yo",
tense:"-go + e → ie  /  e → ie",
formation:"tengo / quiero"
},

{
before:"Yo ",
after:" a tu hermana.",
verb:"conocer",
answer:"conozco",
signal:"yo",
tense:"Irregular en 'yo' (-zco)",
formation:"conozco, conoces, conoce, conocemos, conocéis, conocen"
},

{
before:"Ella ",
after:" mucho frío.",
verb:"sentir",
answer:"siente",
signal:"ella",
tense:"Cambio de raíz e → ie",
formation:"siento, sientes, siente, sentimos, sentís, sienten"
},

{
before:"Nosotros no ",
after:" salir hoy.",
verb:"poder",
answer:"podemos",
signal:"nosotros (sin cambio de raíz)",
tense:"Cambio de raíz o → ue",
formation:"puedo, puedes, puede, podemos, podéis, pueden"
},

{
before:"Yo no ",
after:" la respuesta.",
verb:"saber",
answer:"sé",
signal:"yo",
tense:"Irregular solo en 'yo'",
formation:"sé, sabes, sabe, sabemos, sabéis, saben"
},

{
before:"Este perfume ",
after:" muy bien.",
verb:"oler",
answer:"huele",
signal:"él/ella/ello",
tense:"Cambio de raíz o → ue",
formation:"huelo, hueles, huele, olemos, oléis, huelen"
},

{
before:"Yo ",
after:" el pan a la mesa.",
verb:"traer",
answer:"traigo",
signal:"yo",
tense:"Irregular en 'yo' (-go)",
formation:"traigo, traes, trae, traemos, traéis, traen"
},

{
before:"Ella ",
after:" el café con leche.",
verb:"preferir",
answer:"prefiere",
signal:"ella",
tense:"Cambio de raíz e → ie",
formation:"prefiero, prefieres, prefiere, preferimos, preferís, prefieren"
},

{
before:"Nosotros ",
after:" ir a la playa.",
verb:"querer",
answer:"queremos",
signal:"nosotros (sin cambio de raíz)",
tense:"Cambio de raíz e → ie",
formation:"quiero, quieres, quiere, queremos, queréis, quieren"
},

{
before:"Ellos ",
after:" una casa nueva.",
verb:"construir",
answer:"construyen",
signal:"ellos",
tense:"Verbos en -uir (i → y)",
formation:"construyo, construyes, construye, construimos, construís, construyen"
},

{
before:"Yo ",
after:" del español al alemán.",
verb:"traducir",
answer:"traduzco",
signal:"yo",
tense:"Irregular en 'yo' (-zco)",
formation:"traduzco, traduces, traduce, traducimos, traducís, traducen"
},

{
before:"Mis amigos ",
after:" a verme el sábado.",
verb:"venir",
answer:"vienen",
signal:"ellos",
tense:"-go + cambio e → ie",
formation:"vengo, vienes, viene, venimos, venís, vienen"
},

{
before:"Mis padres ",
mid:" hasta tarde y ",
after:" a las dos.",
verb:"dormir / almorzar",
answer:"duermen",
answer2:"almuerzan",
signal:"ellos + ellos",
tense:"o → ue  /  o → ue",
formation:"duermen / almuerzan"
},

{
before:"Yo ",
after:" un pájaro en el árbol.",
verb:"ver",
answer:"veo",
signal:"yo",
tense:"Irregular solo en 'yo'",
formation:"veo, ves, ve, vemos, veis, ven"
},

{
before:"Yo siempre ",
after:" en la nieve.",
verb:"caer",
answer:"caigo",
signal:"yo",
tense:"Irregular en 'yo' (-go)",
formation:"caigo, caes, cae, caemos, caéis, caen"
},

{
before:"Yo ",
after:" la pregunta otra vez.",
verb:"repetir",
answer:"repito",
signal:"yo",
tense:"Cambio de raíz e → i",
formation:"repito, repites, repite, repetimos, repetís, repiten"
},

{
before:"Ellos ",
after:" una casa nueva.",
verb:"querer",
answer:"quieren",
signal:"ellos",
tense:"Cambio de raíz e → ie",
formation:"quiero, quieres, quiere, queremos, queréis, quieren"
},

{
before:"Yo no ",
after:" lo que dices.",
verb:"oír",
answer:"oigo",
signal:"yo",
tense:"Irregular: oír (-ig- / i → y)",
formation:"oigo, oyes, oye, oímos, oís, oyen"
},

{
before:"El concierto ",
after:" a las nueve.",
verb:"empezar",
answer:"empieza",
signal:"él/ella/ello",
tense:"Cambio de raíz e → ie",
formation:"empiezo, empiezas, empieza, empezamos, empezáis, empiezan"
},

{
before:"El libro ",
after:" diez euros.",
verb:"costar",
answer:"cuesta",
signal:"él/ella/ello",
tense:"Cambio de raíz o → ue",
formation:"cuesto, cuestas, cuesta, costamos, costáis, cuestan"
},

{
before:"Ellos ",
after:" mucho calor.",
verb:"tener",
answer:"tienen",
signal:"ellos (cambio de raíz)",
tense:"-go + cambio e → ie",
formation:"tengo, tienes, tiene, tenemos, tenéis, tienen"
},

{
before:"Yo ",
mid:" a tu hermano y ",
after:" dónde vive.",
verb:"conocer / saber",
answer:"conozco",
answer2:"sé",
signal:"yo + yo",
tense:"-zco  /  solo en 'yo'",
formation:"conozco / sé"
},

{
before:"Ellos ",
after:" mucho dinero en el juego.",
verb:"perder",
answer:"pierden",
signal:"ellos",
tense:"Cambio de raíz e → ie",
formation:"pierdo, pierdes, pierde, perdemos, perdéis, pierden"
},

{
before:"Ellos ",
after:" muy simpáticos.",
verb:"ser",
answer:"son",
signal:"ellos",
tense:"Totalmente irregular",
formation:"soy, eres, es, somos, sois, son"
},

{
before:"Nosotros ",
after:" de vacaciones.",
verb:"estar",
answer:"estamos",
signal:"nosotros",
tense:"Irregular solo en 'yo'",
formation:"estoy, estás, está, estamos, estáis, están"
},

{
before:"Nosotros ",
after:" al cine esta noche.",
verb:"ir",
answer:"vamos",
signal:"nosotros",
tense:"Totalmente irregular",
formation:"voy, vas, va, vamos, vais, van"
},

{
before:"Yo ",
after:" profesora en un colegio.",
verb:"ser",
answer:"soy",
signal:"yo (profesión)",
tense:"Totalmente irregular",
formation:"soy, eres, es, somos, sois, son"
},

{
before:"Ella ",
after:" que no puede venir.",
verb:"decir",
answer:"dice",
signal:"ella",
tense:"-go + cambio e → i",
formation:"digo, dices, dice, decimos, decís, dicen"
},

{
before:"Yo ",
after:" la ventana por la noche.",
verb:"cerrar",
answer:"cierro",
signal:"yo",
tense:"Cambio de raíz e → ie",
formation:"cierro, cierras, cierra, cerramos, cerráis, cierran"
},

{
before:"Ellos ",
after:" música en el salón.",
verb:"oír",
answer:"oyen",
signal:"ellos",
tense:"Irregular: oír (-ig- / i → y)",
formation:"oigo, oyes, oye, oímos, oís, oyen"
},

{
before:"Yo ",
after:" muy cansado hoy.",
verb:"estar",
answer:"estoy",
signal:"yo",
tense:"Irregular solo en 'yo'",
formation:"estoy, estás, está, estamos, estáis, están"
},

{
before:"Yo ",
after:" en ti todo el día.",
verb:"pensar",
answer:"pienso",
signal:"yo",
tense:"Cambio de raíz e → ie",
formation:"pienso, piensas, piensa, pensamos, pensáis, piensan"
},

{
before:"Yo ",
after:" al banco por la mañana.",
verb:"ir",
answer:"voy",
signal:"yo",
tense:"Totalmente irregular",
formation:"voy, vas, va, vamos, vais, van"
},

{
before:"Yo ",
after:" la tarea todos los días.",
verb:"hacer",
answer:"hago",
signal:"yo",
tense:"Irregular en 'yo' (-go)",
formation:"hago, haces, hace, hacemos, hacéis, hacen"
},

{
before:"Yo le ",
after:" un regalo a mi madre.",
verb:"dar",
answer:"doy",
signal:"yo",
tense:"Irregular solo en 'yo'",
formation:"doy, das, da, damos, dais, dan"
},

{
before:"Yo ",
mid:" la cena y mi hermano ",
after:" la mesa.",
verb:"hacer / poner",
answer:"hago",
answer2:"pone",
signal:"yo + él",
tense:"-go  /  -go",
formation:"hago / pone"
},

{
before:"Yo ",
after:" dos hermanos.",
verb:"tener",
answer:"tengo",
signal:"yo",
tense:"-go + cambio e → ie",
formation:"tengo, tienes, tiene, tenemos, tenéis, tienen"
},

{
before:"Ella ",
mid:" que ",
after:" a venir mañana.",
verb:"decir / ir",
answer:"dice",
answer2:"va",
signal:"ella + ella",
tense:"-go + e → i  /  totalmente irregular",
formation:"dice / va"
},

{
before:"Ella ",
after:" las instrucciones.",
verb:"seguir",
answer:"sigue",
signal:"ella",
tense:"Cambio de raíz e → i",
formation:"sigo, sigues, sigue, seguimos, seguís, siguen"
},

{
before:"Yo ",
after:" mis llaves en el bolso.",
verb:"encontrar",
answer:"encuentro",
signal:"yo",
tense:"Cambio de raíz o → ue",
formation:"encuentro, encuentras, encuentra, encontramos, encontráis, encuentran"
},

{
before:"Nosotros ",
after:" ocho horas.",
verb:"dormir",
answer:"dormimos",
signal:"nosotros (sin cambio de raíz)",
tense:"Cambio de raíz o → ue",
formation:"duermo, duermes, duerme, dormimos, dormís, duermen"
},

{
before:"Ella ",
mid:" en tren y ",
after:" en coche.",
verb:"venir / volver",
answer:"viene",
answer2:"vuelve",
signal:"ella + ella",
tense:"-go + e → ie  /  o → ue",
formation:"viene / vuelve"
},

{
before:"Yo siempre ",
after:" la verdad.",
verb:"decir",
answer:"digo",
signal:"yo",
tense:"-go + cambio e → i",
formation:"digo, dices, dice, decimos, decís, dicen"
},

{
before:"¿Tú ",
after:" venir a mi fiesta?",
verb:"poder",
answer:"puedes",
signal:"tú",
tense:"Cambio de raíz o → ue",
formation:"puedo, puedes, puede, podemos, podéis, pueden"
},

{
before:"Ellos ",
after:" una pizza grande.",
verb:"pedir",
answer:"piden",
signal:"ellos",
tense:"Cambio de raíz e → i",
formation:"pido, pides, pide, pedimos, pedís, piden"
},

{
before:"Yo ",
after:" a casa a las seis.",
verb:"volver",
answer:"vuelvo",
signal:"yo",
tense:"Cambio de raíz o → ue",
formation:"vuelvo, vuelves, vuelve, volvemos, volvéis, vuelven"
},

{
before:"Nosotros ",
mid:" al cine y ",
after:" una película.",
verb:"ir / ver",
answer:"vamos",
answer2:"vemos",
signal:"nosotros + nosotros",
tense:"totalmente irregular  /  ver",
formation:"vamos / vemos"
},

{
before:"Ellos ",
after:" en el sofá.",
verb:"dormir",
answer:"duermen",
signal:"ellos",
tense:"Cambio de raíz o → ue",
formation:"duermo, duermes, duerme, dormimos, dormís, duermen"
},

{
before:"Yo ",
after:" a mi abuela cada semana.",
verb:"ver",
answer:"veo",
signal:"yo",
tense:"Irregular solo en 'yo'",
formation:"veo, ves, ve, vemos, veis, ven"
},

{
before:"Ellos ",
mid:" viajar, pero no ",
after:" dinero.",
verb:"querer / tener",
answer:"quieren",
answer2:"tienen",
signal:"ellos + ellos",
tense:"e → ie  /  -go + e → ie",
formation:"quieren / tienen"
},

{
before:"Nosotros ",
after:" en el futuro.",
verb:"pensar",
answer:"pensamos",
signal:"nosotros (sin cambio de raíz)",
tense:"Cambio de raíz e → ie",
formation:"pienso, piensas, piensa, pensamos, pensáis, piensan"
},

{
before:"Yo no ",
mid:" la respuesta, pero ",
after:" que es correcta.",
verb:"saber / pensar",
answer:"sé",
answer2:"pienso",
signal:"yo + yo",
tense:"solo en 'yo'  /  e → ie",
formation:"sé / pienso"
},

{
before:"Yo ",
after:" un coche rojo.",
verb:"conducir",
answer:"conduzco",
signal:"yo",
tense:"Irregular en 'yo' (-zco)",
formation:"conduzco, conduces, conduce, conducimos, conducís, conducen"
}

]

};
