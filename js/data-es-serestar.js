/* ==========================================================
   js/data-es-serestar.js
   Ejercicio adicional de español: Ser vs. Estar vs. Hay,
   mezclado, más frases con dos huecos (las cuatro
   combinaciones: ser+estar, estar+ser, ser+ser, estar+estar).
========================================================== */

const spanishSerEstar = {

    language: "es-serestar",

    title: "Ser vs. Estar vs. Hay",

    description:
        "Completa el texto con la forma correcta de ser, estar o hay.",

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
before:"Ellos ",
after:" estudiando para el examen.",
verb:"ser/estar/hay",
answer:"están",
signal:"acción en progreso",
tense:"ESTAR – progresivo (gerundio)",
formation:"está/están"
},

{
before:"Las ventanas ",
after:" abiertas.",
verb:"ser/estar/hay",
answer:"están",
signal:"resultado de una acción",
tense:"ESTAR – resultado (participio)",
formation:"está/están"
},

{
before:"El niño ",
mid:" enfermo hoy porque ",
after:" muy pequeño todavía y se resfría fácilmente.",
verb:"ser/estar/hay",
answer:"está",
answer2:"es",
signal:"estar (estado) + ser (característica)",
tense:"ESTAR + SER",
formation:"está + es"
},

{
before:"",
after:" un parque cerca de mi casa.",
verb:"ser/estar/hay",
answer:"Hay",
signal:"existencia (sustantivo indefinido)",
tense:"HAY – existencia",
formation:"hay + sustantivo"
},

{
before:"Ellos ",
after:" de Argentina.",
verb:"ser/estar/hay",
answer:"son",
signal:"nacionalidad/origen",
tense:"SER – nacionalidad y origen",
formation:"es/son"
},

{
before:"Ellas ",
mid:" hermanas y ",
after:" de Colombia.",
verb:"ser/estar/hay",
answer:"son",
answer2:"son",
signal:"ser (relación) + ser (origen)",
tense:"SER + SER",
formation:"son + son"
},

{
before:"Nosotros ",
after:" cinco en la familia.",
verb:"ser/estar/hay",
answer:"somos",
signal:"cantidad/número",
tense:"SER – cantidad",
formation:"es/son"
},

{
before:"La leche ",
after:" en la nevera.",
verb:"ser/estar/hay",
answer:"está",
signal:"sustantivo determinado (la leche) + ubicación",
tense:"ESTAR – ubicación (sustantivo determinado)",
formation:"está/están"
},

{
before:"Mi hermano ",
mid:" médico, pero hoy ",
after:" enfermo y no puede trabajar.",
verb:"ser/estar/hay",
answer:"es",
answer2:"está",
signal:"ser (profesión) + estar (estado temporal)",
tense:"SER + ESTAR",
formation:"es + está"
},

{
before:"Ella ",
after:" muy contenta hoy.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado emocional temporal",
tense:"ESTAR – estado emocional",
formation:"está/están"
},

{
before:"Yo ",
after:" alemán.",
verb:"ser/estar/hay",
answer:"soy",
signal:"nacionalidad/origen",
tense:"SER – nacionalidad y origen",
formation:"es/son"
},

{
before:"En la nevera ",
after:" leche y huevos.",
verb:"ser/estar/hay",
answer:"hay",
signal:"existencia (sustantivo indefinido)",
tense:"HAY – existencia",
formation:"hay + sustantivo"
},

{
before:"Después del viaje, ellos ",
after:" muy cansados.",
verb:"ser/estar/hay",
answer:"están",
signal:"estado temporal",
tense:"ESTAR – estado temporal",
formation:"está/están"
},

{
before:"La boda ",
after:" en el jardín.",
verb:"ser/estar/hay",
answer:"es",
signal:"evento (tener lugar)",
tense:"SER – eventos",
formation:"es/son"
},

{
before:"Los niños ",
after:" en el jardín.",
verb:"ser/estar/hay",
answer:"están",
signal:"ubicación",
tense:"ESTAR – ubicación",
formation:"está/están"
},

{
before:"En la clase ",
after:" veinte estudiantes.",
verb:"ser/estar/hay",
answer:"hay",
signal:"cantidad + sustantivo",
tense:"HAY – existencia (cantidad)",
formation:"hay + número + sustantivo"
},

{
before:"Ana ",
after:" profesora de inglés.",
verb:"ser/estar/hay",
answer:"es",
signal:"identidad/profesión",
tense:"SER – identidad y profesión",
formation:"es/son"
},

{
before:"Los estudiantes ",
mid:" nerviosos porque ",
after:" esperando los resultados del examen.",
verb:"ser/estar/hay",
answer:"están",
answer2:"están",
signal:"estar (emoción) + estar (progresivo)",
tense:"ESTAR + ESTAR",
formation:"están + están"
},

{
before:"Mi tío ",
after:" católico.",
verb:"ser/estar/hay",
answer:"es",
signal:"religión",
tense:"SER – religión",
formation:"es/son"
},

{
before:"¿",
after:" un banco por aquí?",
verb:"ser/estar/hay",
answer:"Hay",
signal:"pregunta: ¿existe alguno?",
tense:"HAY – existencia (pregunta)",
formation:"¿hay + sustantivo?"
},

{
before:"El museo ",
after:" en el centro de la ciudad.",
verb:"ser/estar/hay",
answer:"está",
signal:"ubicación",
tense:"ESTAR – ubicación",
formation:"está/están"
},

{
before:"Él ",
after:" enfadado porque llegó tarde.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado emocional temporal",
tense:"ESTAR – estado emocional",
formation:"está/están"
},

{
before:"Este libro ",
after:" de mi hermano.",
verb:"ser/estar/hay",
answer:"es",
signal:"posesión",
tense:"SER – posesión",
formation:"es/son"
},

{
before:"No ",
after:" nadie en casa.",
verb:"ser/estar/hay",
answer:"hay",
signal:"negación: no hay + nadie",
tense:"HAY – existencia (negación)",
formation:"no hay + nadie/nada"
},

{
before:"Los niños ",
after:" muy curiosos por naturaleza.",
verb:"ser/estar/hay",
answer:"son",
signal:"característica permanente",
tense:"SER – característica permanente",
formation:"es/son"
},

{
before:"Nosotros ",
after:" aprendiendo español.",
verb:"ser/estar/hay",
answer:"estamos",
signal:"acción en progreso",
tense:"ESTAR – progresivo (gerundio)",
formation:"está/están"
},

{
before:"Ella ",
after:" alta y delgada.",
verb:"ser/estar/hay",
answer:"es",
signal:"descripción física permanente",
tense:"SER – descripción física",
formation:"es/son"
},

{
before:"¿Dónde ",
after:" los servicios?",
verb:"ser/estar/hay",
answer:"están",
signal:"sustantivo determinado (los servicios) + ¿dónde?",
tense:"ESTAR – ubicación (sustantivo determinado)",
formation:"está/están"
},

{
before:"Mis padres ",
after:" de vacaciones en Italia.",
verb:"ser/estar/hay",
answer:"están",
signal:"ubicación temporal",
tense:"ESTAR – ubicación temporal",
formation:"está/están"
},

{
before:"Ella ",
after:" nerviosa antes del examen.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado emocional temporal",
tense:"ESTAR – estado emocional",
formation:"está/están"
},

{
before:"El cielo ",
after:" azul.",
verb:"ser/estar/hay",
answer:"es",
signal:"característica inherente",
tense:"SER – característica inherente",
formation:"es/son"
},

{
before:"Mañana ",
after:" una reunión importante en la oficina.",
verb:"ser/estar/hay",
answer:"hay",
signal:"evento indefinido (tener lugar)",
tense:"HAY – evento (tener lugar)",
formation:"hay + evento"
},

{
before:"Mi padre ",
mid:" ingeniero y ",
after:" una persona muy trabajadora.",
verb:"ser/estar/hay",
answer:"es",
answer2:"es",
signal:"ser (profesión) + ser (carácter)",
tense:"SER + SER",
formation:"es + es"
},

{
before:"El supermercado ",
after:" cerca de mi casa.",
verb:"ser/estar/hay",
answer:"está",
signal:"ubicación",
tense:"ESTAR – ubicación",
formation:"está/están"
},

{
before:"Ana ",
after:" casada desde hace dos años.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado civil",
tense:"ESTAR – estado civil",
formation:"está/están"
},

{
before:"En la plaza ",
mid:" una fuente y la fuente ",
after:" muy antigua.",
verb:"ser/estar/hay",
answer:"hay",
answer2:"es",
signal:"hay (existencia) + ser (característica)",
tense:"HAY + SER",
formation:"hay + es"
},

{
before:"Mis padres ",
after:" médicos.",
verb:"ser/estar/hay",
answer:"son",
signal:"identidad/profesión",
tense:"SER – identidad y profesión",
formation:"es/son"
},

{
before:"Este vino ",
after:" de Rioja.",
verb:"ser/estar/hay",
answer:"es",
signal:"origen/procedencia",
tense:"SER – origen",
formation:"es/son"
},

{
before:"Yo ",
after:" trabajando en un proyecto nuevo.",
verb:"ser/estar/hay",
answer:"estoy",
signal:"acción en progreso",
tense:"ESTAR – progresivo (gerundio)",
formation:"está/están"
},

{
before:"En mi barrio ",
mid:" un supermercado y el supermercado ",
after:" cerca de mi casa.",
verb:"ser/estar/hay",
answer:"hay",
answer2:"está",
signal:"hay (existencia) + estar (ubicación)",
tense:"HAY + ESTAR",
formation:"hay + está"
},

{
before:"Mi abuelo ",
after:" muy generoso.",
verb:"ser/estar/hay",
answer:"es",
signal:"característica permanente",
tense:"SER – característica permanente",
formation:"es/son"
},

{
before:"Hoy ",
after:" el quince de mayo.",
verb:"ser/estar/hay",
answer:"es",
signal:"fecha",
tense:"SER – fecha",
formation:"es/son"
},

{
before:"La farmacia ",
after:" al lado del banco.",
verb:"ser/estar/hay",
answer:"está",
signal:"ubicación",
tense:"ESTAR – ubicación",
formation:"está/están"
},

{
before:"En la fiesta ",
mid:" mucha gente y todos ",
after:" contentos.",
verb:"ser/estar/hay",
answer:"hay",
answer2:"están",
signal:"hay (existencia) + estar (estado)",
tense:"HAY + ESTAR",
formation:"hay + están"
},

{
before:"Ella ",
after:" mi mejor amiga.",
verb:"ser/estar/hay",
answer:"es",
signal:"relación",
tense:"SER – relación",
formation:"es/son"
},

{
before:"La puerta ",
after:" cerrada.",
verb:"ser/estar/hay",
answer:"está",
signal:"resultado de una acción",
tense:"ESTAR – resultado (participio)",
formation:"está/están"
},

{
before:"Estas llaves ",
after:" mías.",
verb:"ser/estar/hay",
answer:"son",
signal:"posesión",
tense:"SER – posesión",
formation:"es/son"
},

{
before:"En la ciudad ",
mid:" museos y ",
after:" muchos parques.",
verb:"ser/estar/hay",
answer:"hay",
answer2:"hay",
signal:"hay (existencia) + hay (existencia)",
tense:"HAY + HAY",
formation:"hay + hay"
},

{
before:"La mesa ",
after:" de madera.",
verb:"ser/estar/hay",
answer:"es",
signal:"material",
tense:"SER – material",
formation:"es/son"
},

{
before:"La casa ",
mid:" muy limpia porque mi madre ",
after:" ordenando todo el día.",
verb:"ser/estar/hay",
answer:"está",
answer2:"está",
signal:"estar (resultado) + estar (progresivo)",
tense:"ESTAR + ESTAR",
formation:"está + está"
},

{
before:"Hoy ",
after:" nublado.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado del tiempo",
tense:"ESTAR – estado del tiempo",
formation:"está/están"
},

{
before:"En la nevera ",
mid:" leche, pero no ",
after:" huevos.",
verb:"ser/estar/hay",
answer:"hay",
answer2:"hay",
signal:"hay (existencia) + negación",
tense:"HAY + HAY",
formation:"hay + hay"
},

{
before:"Madrid ",
after:" en el centro de España.",
verb:"ser/estar/hay",
answer:"está",
signal:"ubicación",
tense:"ESTAR – ubicación",
formation:"está/están"
},

{
before:"",
after:" la una de la madrugada.",
verb:"ser/estar/hay",
answer:"Es",
signal:"hora",
tense:"SER – hora",
formation:"es/son"
},

{
before:"Ana ",
mid:" de España, pero ahora ",
after:" viviendo en Alemania.",
verb:"ser/estar/hay",
answer:"es",
answer2:"está",
signal:"ser (origen) + estar (progresivo)",
tense:"SER + ESTAR",
formation:"es + está"
},

{
before:"En la foto ",
after:" tres personas.",
verb:"ser/estar/hay",
answer:"hay",
signal:"cantidad + sustantivo",
tense:"HAY – existencia (cantidad)",
formation:"hay + número + sustantivo"
},

{
before:"",
after:" las tres de la tarde.",
verb:"ser/estar/hay",
answer:"Son",
signal:"hora",
tense:"SER – hora",
formation:"es/son"
},

{
before:"Mi teléfono ",
after:" roto.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado temporal de un objeto",
tense:"ESTAR – estado temporal",
formation:"está/están"
},

{
before:"Ellos ",
mid:" cansados porque la conferencia ",
after:" muy larga.",
verb:"ser/estar/hay",
answer:"están",
answer2:"es",
signal:"estar (estado) + ser (característica)",
tense:"ESTAR + SER",
formation:"está + es"
},

{
before:"Aquí no ",
after:" wifi.",
verb:"ser/estar/hay",
answer:"hay",
signal:"negación: no hay + sustantivo",
tense:"HAY – existencia (negación)",
formation:"no hay + sustantivo"
},

{
before:"El trabajo ya ",
after:" terminado.",
verb:"ser/estar/hay",
answer:"está",
signal:"resultado de una acción",
tense:"ESTAR – resultado (participio)",
formation:"está/están"
},

{
before:"Aquel hombre ",
after:" el director de la empresa.",
verb:"ser/estar/hay",
answer:"es",
signal:"identidad",
tense:"SER – identidad",
formation:"es/son"
},

{
before:"Mi abuela ",
after:" enferma esta semana.",
verb:"ser/estar/hay",
answer:"está",
signal:"estado de salud",
tense:"ESTAR – estado de salud",
formation:"está/están"
},

{
before:"En el salón ",
mid:" dos sofás, pero ",
after:" muy viejos.",
verb:"ser/estar/hay",
answer:"hay",
answer2:"están",
signal:"hay (existencia) + estar (estado)",
tense:"HAY + ESTAR",
formation:"hay + están"
}

]

};
