/* Original exercises, generated from explicitly gendered vocabulary and curated sentences. */
(function(root){
"use strict";
const lessons=[
{id:1,title:"Artikel",subtitle:"Définis et indéfinis",forms:"le · la · l’ · les · un · une · des",rule:"Bestimmt: le (m.), la (f.), l’ (vor Vokal oder stummem h), les (Plural). Unbestimmt: un (m.), une (f.), des (Plural). Bei à/de + le/les entstehen au, aux, du, des.",examples:["le livre – das Buch","une table – ein Tisch","l’école – die Schule","aux enfants – den Kindern"],source:"S. 30, 107–110"},
{id:2,title:"Teilungsartikel",subtitle:"Articles partitifs",forms:"du · de la · de l’ · des · de · d’",rule:"Bei nicht abgezählten Mengen: du (m.), de la (f.), de l’ (vor Vokal/stummem h). Des kann bei massenhaften Pluralbezeichnungen partitiv sein (z. B. des pâtes). Nach ne…pas steht bei einem unbestimmten direkten Objekt meist de/d’. Verneinung mit être ist eine Ausnahme.",examples:["du pain – Brot","de la soupe – Suppe","de l’eau – Wasser","pas de lait – keine Milch"],source:"S. 107–109"},
{id:3,title:"Demonstrativbegleiter",subtitle:"Démonstratifs",forms:"ce · cet · cette · ces",rule:"Ce vor maskulinen Nomen mit Konsonant oder h aspiré; cet vor maskulinen Nomen mit Vokal oder h muet; cette bei femininen Nomen; ces im Plural.",examples:["ce livre – dieses Buch","cet arbre – dieser Baum","cette école – diese Schule","ces fleurs – diese Blumen"],source:"S. 111–112"},
{id:4,title:"Possessivbegleiter",subtitle:"Possessifs",forms:"mon · ma · mes · ton · ta · tes · son · sa · ses · notre · nos · votre · vos · leur · leurs",rule:"Wähle die Person des Besitzers und die Form nach dem französischen Nomen. Bei einem femininen Nomen vor Vokal oder h muet: mon, ton, son statt ma, ta, sa. Bei mehreren Besitzern: leur vor einem Singularnomen, leurs vor einem Pluralnomen.",examples:["mon amie – meine Freundin","sa voiture – sein/ihr Auto","notre maison – unser Haus","leurs livres – ihre Bücher"],source:"S. 110–111"},
{id:5,title:"Frage & Ausruf",subtitle:"Interrogatifs et exclamatifs",forms:"quel · quelle · quels · quelles",rule:"Quel passt sich in Genus und Zahl an das französische Nomen an. Es kann eine Frage oder einen Ausruf einleiten.",examples:["Quel livre ? – Welches Buch?","Quelle heure est-il ? – Wie spät ist es?","Quels films ? – Welche Filme?","Quelles belles fleurs ! – Was für schöne Blumen!"],source:"S. 113"},
{id:6,title:"Unbestimmte Begleiter",subtitle:"Indéfinis",forms:"chaque · plusieurs · quelques · aucun · aucune · tout · toute · tous · toutes · certains · certaines",rule:"Chaque bedeutet jeder/jede und steht im Singular. Plusieurs und quelques stehen im Plural. Aucun/aucune richten sich nach dem Nomen, ebenso tout/toute/tous/toutes und certains/certaines. Die Bedeutung entscheidet mit.",examples:["chaque jour – jeden Tag","plusieurs livres – mehrere Bücher","aucune idée – keine Idee","toutes les fleurs – alle Blumen"],source:"S. 114"},
{id:7,title:"Zahlbegleiter",subtitle:"Numéraux cardinaux",forms:"deux · trois · quatre · cinq · six · sept · huit · neuf · dix",rule:"Kardinalzahlen geben die genaue Anzahl an. Hier übst du Zahlbegleiter vor Nomen. Ordnungszahlen (premier, deuxième …) werden in der französischen Schulgrammatik als Adjektive behandelt und sind nicht Schwerpunkt dieses Trainers.",examples:["deux livres – zwei Bücher","trois pommes – drei Äpfel","cinq personnes – fünf Personen","dix minutes – zehn Minuten"],source:"S. 112–113"}
];
// [fr singular, plural, gender, vowel or mute h, German definite sg, indefinite sg, German plural, German bare sg]
const nouns=[
["livre","livres","m",0,"das Buch","ein Buch","Bücher","Buch"],
["chien","chiens","m",0,"der Hund","ein Hund","Hunde","Hund"],
["chat","chats","m",0,"die Katze","eine Katze","Katzen","Katze"],
["vélo","vélos","m",0,"das Fahrrad","ein Fahrrad","Fahrräder","Fahrrad"],
["train","trains","m",0,"der Zug","ein Zug","Züge","Zug"],
["jardin","jardins","m",0,"der Garten","ein Garten","Gärten","Garten"],
["bureau","bureaux","m",0,"der Schreibtisch","ein Schreibtisch","Schreibtische","Schreibtisch"],
["film","films","m",0,"der Film","ein Film","Filme","Film"],
["garçon","garçons","m",0,"der Junge","ein Junge","Jungen","Junge"],
["pantalon","pantalons","m",0,"die Hose","eine Hose","Hosen","Hose"],
["arbre","arbres","m",1,"der Baum","ein Baum","Bäume","Baum"],
["ami","amis","m",1,"der Freund","ein Freund","Freunde","Freund"],
["appartement","appartements","m",1,"die Wohnung","eine Wohnung","Wohnungen","Wohnung"],
["enfant","enfants","m",1,"das Kind","ein Kind","Kinder","Kind"],
["hôtel","hôtels","m",1,"das Hotel","ein Hotel","Hotels","Hotel"],
["homme","hommes","m",1,"der Mann","ein Mann","Männer","Mann"],
["héros","héros","m",0,"der Held","ein Held","Helden","Held"],
["maison","maisons","f",0,"das Haus","ein Haus","Häuser","Haus"],
["table","tables","f",0,"der Tisch","ein Tisch","Tische","Tisch"],
["voiture","voitures","f",0,"das Auto","ein Auto","Autos","Auto"],
["fleur","fleurs","f",0,"die Blume","eine Blume","Blumen","Blume"],
["chaise","chaises","f",0,"der Stuhl","ein Stuhl","Stühle","Stuhl"],
["pomme","pommes","f",0,"der Apfel","ein Apfel","Äpfel","Apfel"],
["robe","robes","f",0,"das Kleid","ein Kleid","Kleider","Kleid"],
["porte","portes","f",0,"die Tür","eine Tür","Türen","Tür"],
["lettre","lettres","f",0,"der Brief","ein Brief","Briefe","Brief"],
["clé","clés","f",0,"der Schlüssel","ein Schlüssel","Schlüssel","Schlüssel"],
["photo","photos","f",0,"das Foto","ein Foto","Fotos","Foto"],
["école","écoles","f",1,"die Schule","eine Schule","Schulen","Schule"],
["amie","amies","f",1,"die Freundin","eine Freundin","Freundinnen","Freundin"],
["idée","idées","f",1,"die Idee","eine Idee","Ideen","Idee"],
["histoire","histoires","f",1,"die Geschichte","eine Geschichte","Geschichten","Geschichte"],
["adresse","adresses","f",1,"die Adresse","eine Adresse","Adressen","Adresse"],
["orange","oranges","f",1,"die Orange","eine Orange","Orangen","Orange"],
["horloge","horloges","f",1,"die Uhr","eine Uhr","Uhren","Uhr"],
["hache","haches","f",0,"die Axt","eine Axt","Äxte","Axt"]
];
const groups={
article:["le","la","l’","les","un","une","des"],
contraction:["au","aux","du","des","à la","à l’","de la","de l’"],
partitive:["du","de la","de l’","des","de","d’"],
demo:["ce","cet","cette","ces"],
poss:["mon","ma","mes","ton","ta","tes","son","sa","ses","notre","nos","votre","vos","leur","leurs"],
inter:["quel","quelle","quels","quelles"],
indef:["chaque","plusieurs","quelques","aucun","aucune","tout","toute","tous","toutes","certains","certaines"],
num:["deux","trois","quatre","cinq","six","sept","huit","neuf","dix"]
};
const labels={
article:"Artikel",contraction:"Verschmolzene Artikel",partitive:"Teilungsartikel & Verneinung",demo:"Demonstrativbegleiter",poss:"Possessivbegleiter",inter:"Frage- / Ausrufebegleiter",indef:"Unbestimmte Begleiter",num:"Zahlbegleiter"};
const questions=[];
const caps=s=>s[0].toUpperCase()+s.slice(1);
function full(template,a){return template.replace("___ ",a+(a.endsWith("’")?"":" ")).replace("___",a).replace(/^./u,x=>x.toUpperCase());}
function add(level,group,template,a,de,hint,why,extra={}){
  if(!groups[group].includes(a)) throw Error("Ungültige Lösung "+a);
  questions.push({id:"d"+String(questions.length+1).padStart(4,"0"),level,group,template,a,de,hint,why,full:full(template,a),...extra});
}
const nounHint=(n,p)=>p?"Plural":((n[2]==="m"?"maskulin":"feminin")+", Singular"+(n[3]?", Vokal / stummes h":/^[hH]/.test(n[0])?", h aspiré":""));
const agree=(n,p)=>p?"Plural":(n[2]==="m"?"maskulin":"feminin")+", Singular";
const germanForm=(n,stem)=>stem+(n[4].startsWith("die ")?"e":n[4].startsWith("der ")?"er":"es")+" "+n[7];
const possessGerman=(n,stem,p)=> {
  if(stem==="unser"||stem==="euer"){if(p||n[4].startsWith("die "))return (stem==="euer"?"eure":"unsere")+" "+(p?n[6]:n[7]);return stem+" "+n[7];}
  return stem+((p||n[4].startsWith("die "))?"e":"")+" "+(p?n[6]:n[7]);
};
for (const n of nouns){
 const [sg,pl,g,v,def,ind,plural]=n;
 const art=v?"l’":g==="m"?"le":"la";
 add(1,"article","___ "+sg,art,def,nounHint(n,false),"Bestimmt: "+(v?"vor Vokal/stummem h wird le/la zu l’.":g==="m"?"maskuliner Singular → le.":"femininer Singular → la."));
 add(1,"article","___ "+sg,g==="m"?"un":"une",ind,nounHint(n,false),"Unbestimmt: "+(g==="m"?"maskuliner Singular → un.":"femininer Singular → une."));
 add(1,"article","___ "+pl,"les","die "+plural,nounHint(n,true),"Bestimmt im Plural → les, unabhängig vom Genus.");
 add(1,"article","___ "+pl,"des","einige "+plural+" (unbestimmter Artikel, ohne genaue Zahl)",nounHint(n,true),"Unbestimmter Plural → des. Hier wird der unbestimmte Artikel gesucht.");
 const d=g==="f"?"cette":v?"cet":"ce";
 add(3,"demo","___ "+sg,d,germanForm(n,"dies"),nounHint(n,false),g==="f"?"Femininer Singular → cette.":v?"Maskuliner Singular vor Vokal/stummem h → cet.":"Maskuliner Singular vor Konsonant/h aspiré → ce.");
 add(3,"demo","___ "+pl,"ces","diese "+plural,nounHint(n,true),"Demonstrativbegleiter im Plural → ces.");
}
const possess=[
["mon","ma","mes","mein","ich"],["ton","ta","tes","dein","du"],["son","sa","ses","sein","eine dritte Person"],
["notre","notre","nos","unser","wir"],["votre","votre","vos","euer","ihr (mehrere angesprochene Personen)"],["leur","leur","leurs","ihr","sie (mehrere Besitzer)"]
];
for(const [i,n] of nouns.entries()){
 for(let j=0;j<possess.length;j++){
  const [m,f,p,stem,owner]=possess[j];
  const plural=(i+j)%3===0;
  let a=plural?p:(n[2]==="f"&&!n[3]?f:m);
  let de=possessGerman(n,stem,plural);
  if(stem==="sein")de+=" (Besitzer: eine männliche Person)";
  if(stem==="ihr")de+=" (Besitzer: mehrere Personen)";
  if(stem==="euer")de+=" (mehrere Angesprochene)";
  let why="Besitzer: "+owner+". "+agree(n,plural)+" → "+a+".";
  if(!plural&&n[2]==="f"&&n[3]&&j<3)why+=" Vor Vokal oder stummem h steht auch beim femininen Nomen "+m+".";
  add(4,"poss","___ "+n[plural?1:0],a,de,nounHint(n,plural)+" · Besitzer: "+owner,why);
 }
}
for(const [i,n] of nouns.entries()){
 const pl=i%2===1, a=pl?(n[2]==="m"?"quels":"quelles"):(n[2]==="m"?"quel":"quelle");
 const de=pl?"Welche "+n[6]+"?":caps(germanForm(n,"welch"))+"?";
 add(5,"inter","___ "+n[pl?1:0]+" ?",a,de,nounHint(n,pl),"Fragebegleiter: "+agree(n,pl)+" → "+a+".");
}
const curated=[
[1,"contraction","Je vais ___ cinéma.","au","Ich gehe ins Kino.","à + le","à + le verschmilzt zu au."],
[1,"contraction","Nous allons ___ musée.","au","Wir gehen ins Museum.","à + le","à + le → au."],
[1,"contraction","Elle va ___ marché.","au","Sie geht zum Markt.","à + le","à + le → au."],
[1,"contraction","Je parle ___ enfants.","aux","Ich spreche mit den Kindern.","à + les","à + les → aux."],
[1,"contraction","Il écrit ___ amis.","aux","Er schreibt den Freunden.","à + les","à + les → aux."],
[1,"contraction","Elle donne du pain ___ oiseaux.","aux","Sie gibt den Vögeln Brot.","à + les","à + les → aux."],
[1,"contraction","Je reviens ___ travail.","du","Ich komme von der Arbeit zurück.","de + le","de + le → du."],
[1,"contraction","Il sort ___ garage.","du","Er kommt aus der Garage.","de + le","de + le → du."],
[1,"contraction","Les jouets ___ enfants sont ici.","des","Die Spielsachen der Kinder sind hier.","de + les","de + les → des."],
[1,"contraction","La couleur ___ fleurs est belle.","des","Die Farbe der Blumen ist schön.","de + les","de + les → des."],
[1,"contraction","Je vais ___ gare.","à la","Ich gehe zum Bahnhof.","à + la","Keine Verschmelzung bei à + la."],
[1,"contraction","Elle est ___ école.","à l’","Sie ist in der Schule.","à + l’","À + l’ bleibt à l’."],
[1,"contraction","Je reviens ___ plage.","de la","Ich komme vom Strand zurück.","de + la","De + la wird nicht verschmolzen."],
[1,"contraction","Nous sortons ___ hôtel.","de l’","Wir kommen aus dem Hotel.","de + l’","De + l’ bleibt de l’."],
[2,"partitive","Je mange ___ pain.","du","Ich esse Brot (eine unbestimmte Menge).","pain: m.","Unbestimmte Menge, maskulin: du."],
[2,"partitive","Il boit ___ lait.","du","Er trinkt Milch.","lait: m.","Unbestimmte Menge, maskulin: du."],
[2,"partitive","Elle prépare ___ riz.","du","Sie bereitet Reis zu.","riz: m.","Unbestimmte Menge, maskulin: du."],
[2,"partitive","Nous achetons ___ fromage.","du","Wir kaufen Käse.","fromage: m.","Unbestimmte Menge, maskulin: du."],
[2,"partitive","Tu veux ___ café ?","du","Möchtest du Kaffee (etwas davon)?","café: m.","Unbestimmte Menge, maskulin: du."],
[2,"partitive","Je voudrais ___ beurre.","du","Ich hätte gern Butter.","beurre: m.","Unbestimmte Menge, maskulin: du."],
[2,"partitive","Je mange ___ soupe.","de la","Ich esse Suppe.","soupe: f.","Unbestimmte Menge, feminin: de la."],
[2,"partitive","Nous achetons ___ farine.","de la","Wir kaufen Mehl.","farine: f.","Unbestimmte Menge, feminin: de la."],
[2,"partitive","Elle ajoute ___ crème.","de la","Sie gibt Sahne dazu.","crème: f.","Unbestimmte Menge, feminin: de la."],
[2,"partitive","Il mange ___ viande.","de la","Er isst Fleisch.","viande: f.","Unbestimmte Menge, feminin: de la."],
[2,"partitive","Tu prends ___ confiture ?","de la","Nimmst du Marmelade?","confiture: f.","Unbestimmte Menge, feminin: de la."],
[2,"partitive","On entend ___ musique.","de la","Man hört Musik.","musique: f.","Unbestimmte Menge, feminin: de la."],
[2,"partitive","Je bois ___ eau.","de l’","Ich trinke Wasser.","eau: f., Vokal","Vor Vokal: de l’."],
[2,"partitive","Elle ajoute ___ huile.","de l’","Sie gibt Öl dazu.","huile: f., h muet","Vor stummem h: de l’."],
[2,"partitive","Il a ___ argent.","de l’","Er hat Geld.","argent: m., Vokal","Vor Vokal: de l’."],
[2,"partitive","Il y a ___ air frais ici.","de l’","Hier gibt es frische Luft.","air: m., Vokal","Vor Vokal: de l’."],
[2,"partitive","Elle a ___ énergie.","de l’","Sie hat Energie.","énergie: f., Vokal","Vor Vokal: de l’."],
[2,"partitive","Nous mangeons ___ pâtes.","des","Wir essen Nudeln.","pâtes: Plural","Hier: unbestimmte Menge im Plural → des."],
[2,"partitive","Je ne bois pas ___ lait.","de","Ich trinke keine Milch.","ne…pas","Nach ne…pas wird der Teilungsartikel hier zu de."],
[2,"partitive","Elle ne mange pas ___ viande.","de","Sie isst kein Fleisch.","ne…pas","Nach ne…pas wird der Teilungsartikel hier zu de."],
[2,"partitive","Je n’ai pas ___ argent.","d’","Ich habe kein Geld.","ne…pas · Vokal","Bei Verneinung hier de; vor Vokal → d’."],
[2,"partitive","Je ne bois pas ___ eau.","d’","Ich trinke kein Wasser.","ne…pas · Vokal","Bei Verneinung hier de; vor Vokal → d’."],
[2,"partitive","Nous ne mangeons pas ___ pommes.","de","Wir essen keine Äpfel.","ne…pas · unbestimmtes Objekt","Des wird hier bei Verneinung zu de."],
[2,"partitive","Il n’y a pas ___ huile.","d’","Es gibt kein Öl.","ne…pas · h muet","De wird vor h muet zu d’."],
[2,"partitive","Ce n’est pas ___ beurre.","du","Das ist keine Butter.","Verneinung mit être","Bei être bleibt der Teilungsartikel hier erhalten: du."],
[2,"partitive","Ce n’est pas ___ soupe.","de la","Das ist keine Suppe.","Verneinung mit être","Bei être bleibt der Teilungsartikel hier erhalten."],
[3,"demo","___ homme est mon voisin.","cet","Dieser Mann ist mein Nachbar.","homme: m., h muet","Maskulin vor h muet → cet."],
[3,"demo","Je prends ___ bus.","ce","Ich nehme diesen Bus.","bus: m.","Maskuliner Singular vor Konsonant → ce."],
[3,"demo","J’aime ___ chanson.","cette","Ich mag dieses Lied.","chanson: f.","Femininer Singular → cette."],
[3,"demo","Regarde ___ chaussures.","ces","Schau dir diese Schuhe an.","chaussures: Plural","Plural → ces."],
[3,"demo","___ arbre est grand.","cet","Dieser Baum ist groß.","arbre: m., Vokal","Maskulin vor Vokal → cet."],
[3,"demo","___ héros est célèbre.","ce","Dieser Held ist berühmt.","héros: m., h aspiré","H aspiré verhindert cet → ce."],
[3,"demo","___ histoire est drôle.","cette","Diese Geschichte ist lustig.","histoire: f., h muet","Feminin bleibt cette – auch vor stummem h."],
[4,"poss","Je cherche ___ clés.","mes","Ich suche meine Schlüssel.","ich · Plural","Ich + Plural → mes."],
[4,"poss","Tu aimes ___ voiture ?","ta","Magst du dein Auto?","du · voiture: f.","Du + feminin Singular → ta."],
[4,"poss","Paul parle de ___ amie.","son","Paul spricht von seiner Freundin.","Paul · amie: f., Vokal","Vor Vokal steht son auch beim femininen Nomen."],
[4,"poss","Marie lit ___ livre.","son","Marie liest ihr Buch.","Marie · livre: m.","Eine Besitzerin; das Nomen ist maskulin → son."],
[4,"poss","Marie lit ___ lettre.","sa","Marie liest ihren Brief.","Marie · lettre: f.","Das französische Nomen ist feminin → sa."],
[4,"poss","Nous aimons ___ ville.","notre","Wir lieben unsere Stadt.","wir · Singular","Wir + Singular → notre."],
[4,"poss","Vous cherchez ___ bagages.","vos","Sie suchen Ihr Gepäck (mehrere Gepäckstücke).","Höflichkeitsform · Plural","Vous + Plural → vos."],
[4,"poss","Les enfants aiment ___ école.","leur","Die Kinder mögen ihre Schule.","mehrere Besitzer · Singular","Mehrere Besitzer, ein Singularnomen → leur."],
[4,"poss","Les enfants rangent ___ jouets.","leurs","Die Kinder räumen ihre Spielsachen auf.","mehrere Besitzer · Plural","Mehrere Besitzer + Plural → leurs."],
[4,"poss","C’est ___ histoire.","mon","Das ist meine Geschichte.","ich · histoire: f., h muet","Vor h muet steht mon statt ma."],
[5,"inter","___ heure est-il ?","quelle","Wie spät ist es?","heure: f.","Femininer Singular → quelle."],
[5,"inter","___ beau jour !","quel","Was für ein schöner Tag!","jour: m.","Ausruf, maskuliner Singular → quel."],
[5,"inter","___ belle surprise !","quelle","Was für eine schöne Überraschung!","surprise: f.","Ausruf, femininer Singular → quelle."],
[5,"inter","___ beaux paysages !","quels","Was für schöne Landschaften!","paysages: m. Pl.","Ausruf, maskuliner Plural → quels."],
[5,"inter","___ bonnes idées !","quelles","Was für gute Ideen!","idées: f. Pl.","Ausruf, femininer Plural → quelles."],
[5,"inter","___ chaussures préfères-tu ?","quelles","Welche Schuhe bevorzugst du?","chaussures: f. Pl.","Frage, femininer Plural → quelles."],
[5,"inter","___ films aimes-tu ?","quels","Welche Filme magst du?","films: m. Pl.","Frage, maskuliner Plural → quels."],
[5,"inter","___ jour sommes-nous ?","quel","Welchen Tag haben wir?","jour: m.","Frage, maskuliner Singular → quel."],
[6,"indef","___ jour","chaque","jeden einzelnen Tag","Bedeutung: jeder einzeln","Chaque ist unveränderlich und steht mit Singular."],
[6,"indef","___ personne","chaque","jede einzelne Person","Bedeutung: jeder einzeln","Chaque steht mit einem Singularnomen."],
[6,"indef","___ semaine","chaque","jede einzelne Woche","Bedeutung: jeder einzeln","Chaque + Singular."],
[6,"indef","___ matin","chaque","jeden einzelnen Morgen","Bedeutung: jeder einzeln","Chaque + Singular."],
[6,"indef","___ livres","plusieurs","mehrere Bücher (mehrere, nicht nur einige)","Bedeutung: mehrere","Plusieurs steht im Plural und ändert seine Form nicht."],
[6,"indef","___ questions","plusieurs","mehrere Fragen (mehrere)","Bedeutung: mehrere","Plusieurs + Plural."],
[6,"indef","___ amis","quelques","ein paar Freunde","Bedeutung: ein paar","Quelques + Plural: einige/ein paar."],
[6,"indef","___ minutes","quelques","ein paar Minuten","Bedeutung: ein paar","Quelques + Plural."],
[6,"indef","Je n’ai ___ idée.","aucune","Ich habe überhaupt keine Idee.","idée: f. Sg. · gar keine","Aucune + femininer Singular."],
[6,"indef","Il n’a ___ doute.","aucun","Er hat keinerlei Zweifel.","doute: m. Sg. · gar keinen","Aucun + maskuliner Singular."],
[6,"indef","Il ne connaît ___ personne.","aucune","Er kennt überhaupt keine Person.","personne: f. Sg.","Aucune + femininer Singular."],
[6,"indef","Je ne trouve ___ problème.","aucun","Ich finde keinerlei Problem.","problème: m. Sg.","Aucun + maskuliner Singular."],
[6,"indef","___ le mois","tout","den ganzen Monat","le mois: m. Sg. · ganz","Tout + maskuliner Singular."],
[6,"indef","___ la journée","toute","den ganzen Tag (die ganze Tagesdauer)","journée: f. Sg. · ganz","Toute + femininer Singular."],
[6,"indef","___ les jours","tous","alle Tage","jours: m. Pl. · alle","Tous + maskuliner Plural."],
[6,"indef","___ les semaines","toutes","alle Wochen","semaines: f. Pl. · alle","Toutes + femininer Plural."],
[6,"indef","___ le village","tout","das ganze Dorf","village: m. Sg.","Tout + maskuliner Singular."],
[6,"indef","___ la ville","toute","die ganze Stadt","ville: f. Sg.","Toute + femininer Singular."],
[6,"indef","___ les enfants","tous","alle Kinder","enfants: m. Pl.","Tous + maskuliner Plural."],
[6,"indef","___ les voitures","toutes","alle Autos","voitures: f. Pl.","Toutes + femininer Plural."],
[6,"indef","___ élèves","certains","bestimmte männliche Schüler (manche, nicht näher genannte)","élèves: hier m. Pl. · manche","Certains + maskuliner Plural."],
[6,"indef","___ personnes","certaines","bestimmte Personen (manche, nicht näher genannte)","personnes: f. Pl. · manche","Certaines + femininer Plural."]
];
for(const row of curated)add(...row);
const nums=[["deux","zwei"],["trois","drei"],["quatre","vier"],["cinq","fünf"],["six","sechs"],["sept","sieben"],["huit","acht"],["neuf","neun"],["dix","zehn"]];
for (let i=0;i<nums.length;i++){
 for(let j=0;j<4;j++){
  const [a,de]=nums[i],n=nouns[(i*4+j*7)%nouns.length];
  add(7,"num","___ "+n[1],a,de+" "+n[6],"Genaue Anzahl",caps(a)+" bedeutet "+de+". Die Kardinalzahl steht vor dem Pluralnomen.");
 }
}
const data={lessons,questions,groups,labels,full};
if(typeof module!=="undefined")module.exports=data;else root.DET=data;
})(typeof globalThis!=="undefined"?globalThis:this);
