/**
 * @ignore
 * BEGIN HEADER
 *
 * Contains:        Word lists for the language detection
 * CVM-Role:        Model
 * Maintainer:      Hendrik Erz
 * License:         GNU GPL v3
 *
 * Description:     This file contains common words of spoken language for every
 *                  language that the reading view can tell apart. Most lines
 *                  of a dialogue consist of these words. All other words are
 *                  judged by their letters, for which these lists are the
 *                  samples (see detect-language.ts).
 *
 *                  Dialects only list what sets them apart from the language
 *                  they belong to, because they share the rest with it.
 *
 *                  Notation: Apostrophes belong to the word (so', 'o, po').
 *                  A trailing ~ is an apostrophe that connects the word with
 *                  the next one, as in l'acqua or g'habt.
 *
 * END HEADER
 */

export const WORDS = {
  de: `
    ich du er sie es wir ihr man mich mir dich dir ihn ihm uns euch ihnen sich
    mein meine meinen meinem meiner dein deine deinen deinem deiner sein seine
    seinen seinem seiner ihre ihren ihrem ihrer unser unsere unseren euer eure
    kein keine keinen keinem keiner der die das den dem des ein eine einen einem
    einer eines dieser diese dieses diesen diesem jeder jede jedes jeden jemand
    jemanden niemand niemanden etwas nichts alles alle allem allen andere
    anderen anderes anders viel viele vielen wenig mehr weniger genug ganz sehr
    so zu nur auch noch schon nicht nein ja doch und oder aber denn weil dass
    wenn als ob wie was wer wen wem wessen wo wohin woher wann warum wieso
    weshalb wozu womit wofür da dort hier hin her hinter jetzt nun dann immer
    nie niemals nix wieder heute morgen gestern abend nacht tag tage tagen woche
    wochen monat monate jahr jahre jahren zeit uhr mal einmal zweimal gleich
    bald später früher eben gerade lange in im an am auf aus bei beim mit nach
    von vom vor über unter für gegen ohne um durch bis seit zum zur zwischen
    neben während wegen trotz ins ans bin bist ist sind seid war warst waren
    wäre wären gewesen habe hab hast hat haben habt hatte hatten hätte hätten
    gehabt werde wirst wird werden wurde wurden würde würden geworden kann
    kannst können könnt könnte könnten konnte konnten muss musst müssen müsste
    musste mussten soll sollst sollen sollte sollten will willst wollen wollt
    wollte wollten darf darfst dürfen durfte mag magst mögen möchte möchten
    möchtest mache machst macht machen gemacht mach tun tut tue tust getan tat
    gehe geh gehst geht gehen gegangen ging komm komme kommst kommt kommen
    gekommen kam sage sag sagst sagt sagen gesagt sagte siehst sieht sehen sehe
    gesehen sieh sah schau schauen weiß weißt wissen wusste gewusst glaube
    glaubst glauben denke denkst denken gedacht dachte heißt heißen gibt gib
    geben gegeben gab nimm nehmen nimmt genommen lass lassen lässt bleib bleibt
    bleiben bleibe steh steht stehen sitzt sitzen setz setzen liegt liegen hör
    hören hört gehört spreche sprechen spricht sprich gesprochen rede reden
    redet frage fragen fragst gefragt wartet warte warten brauche brauchst
    braucht brauchen finde findest finden gefunden esse essen isst gegessen
    trinken trink getrunken schlafen schlaf schläft geschlafen spiele spielen
    spielt gespielt schreibe schreiben schreibt geschrieben lesen gelesen
    lernen arbeiten arbeit helfen hilfe verstehe verstehen versteht verstanden
    vergessen entschuldigung entschuldigen verzeihung bitte danke dank willkommen gern
    gerne gut gute guten guter gutes besser beste schön schöne schönes schlecht
    schlimm richtig falsch wahr wahrscheinlich vielleicht natürlich wirklich
    bestimmt sicher klar genau stimmt allerdings selbstverständlich endlich
    leider lieber liebe lieb fertig müde allein zusammen klein kleine kleinen
    kleines groß große großen neu neue neuen alt alte alten erste ersten letzte
    letzten nächste nächsten halb herr herrn herren frau fräulein gnädige
    gnädiger leute mann männer kind kinder junge mädchen mutter vater mama papa eltern
    bruder schwester sohn tochter onkel tante freund freunde haus hause zimmer
    tür bett tisch stuhl fenster stadt straße weg geld wort worte name namen
    hand hände kopf auge augen gesicht herz gott himmel musik theater oper
    orchester lied stück noten kaffee tee wasser wein bier brot milch geschichte
    ding dinge sache sachen brief buch bad zug wagen koffer hut kleid also ach
    äh ähm hm na nee tja aha oh eins zwei drei vier fünf sechs sieben acht neun
    zehn elf zwölf zwanzig hundert halbe viertel mark pfennig drüben oben unten
    links rechts raus rein runter rauf weiter zurück vorbei überhaupt eigentlich
    irgendwie irgendwo irgendwas manchmal oft außer außerdem sonst trotzdem
    deshalb darum dafür davon daran darauf darüber damit dazu dabei sogar fast
    ziemlich ungefähr egal quatsch unsinn moment ordnung ahnung angst glück
    recht ruhe schuld spaß still ruhig vorsicht achtung herein kalt warm heiß
    verdammt mensch junger idiot esel blöd blöder dumm verrückt halt jawohl gott
    gottes willen wohl direktor kapellmeister doktor professor lehrer schüler
    musiker sänger sängerin konzert probe akt aufführung geige klavier dritte
    dritten zweite zweiten wunderbar großartig ausgezeichnet hervorragend
    deutschland italien venedig neapel rom
    schrecklich furchtbar donnerwetter prima lächerlich unglaublich unmöglich interessant tja`,
  fr: `
    je tu il elle on nous vous ils elles me te se moi toi lui leur leurs eux y
    en le la les un une des du de au aux ce cet cette ces c~ d~ j~ l~ m~ n~ qu~
    s~ t~ jusqu~ lorsqu~ puisqu~ aujourd~ hui mon ma mes ton ta tes son sa ses
    notre nos votre vos que qui quoi dont où quand comment pourquoi combien quel
    quelle quels quelles et ou mais donc car ni si ne pas plus jamais rien
    personne aucun aucune tout tous toute toutes autre autres même mêmes chaque
    quelque quelques plusieurs beaucoup peu trop assez très bien mal mieux moins
    aussi encore déjà toujours souvent parfois maintenant demain hier soir matin
    nuit jour jours semaine mois an ans année heure heures minute minutes temps
    fois ici là voici voilà oui non merci pardon bonjour bonsoir bienvenue revoir salut
    monsieur messieurs madame mesdames mademoiselle avec sans pour par dans sur
    sous chez vers entre avant après depuis pendant contre comme est es suis
    sommes êtes sont était étais étaient étions sera serait serais serez soit
    été être ai as a avons avez ont avait avais avaient aura aurait aurais eu
    avoir fait fais faites font faire faisait ferai fera va vas vais allons
    allez vont aller allé allée ira irai peux peut pouvez pouvons peuvent
    pourrait pourrais pourriez pourrions pouvoir veux veut voulez voulons
    veulent voudrais voudrait voudriez voudrions vouloir dois doit devez devons
    doivent devrait devrais faut falloir sais sait savez savons savoir dis dit
    dites dire disait parle parles parlez parler vois voit voyez voir vu vue
    viens vient venez venir venu venue prends prend prenez prendre pris mets met
    mettez mettre mis donne donnez donner donné crois croit croyez croire pense
    pensez penser aime aimes aimez aimer trouve trouver trouvé cherche chercher
    attends attendez attendre entendu entendre écoute écoutez regarde regardez
    reste restez rester passe passez passer passé demande demander sens tiens
    tenez laisse laissez laisser appelle appelez comprends comprenez comprendre
    connais connaissez mange manger boire bois plaît plaisir ravi ravie désolé
    désolée enchanté enchantée excusez certainement naturellement volontiers
    entendu accord vraiment peut-être plutôt presque juste ensemble bon bonne
    bons bonnes grand grande petit petite petits beau belle belles joli jolie
    jeune vieux vieille nouveau nouvelle premier première dernier dernière
    prochain seul seule vrai vraie faux sûr sûre prêt prête fatigué heureux
    heureuse homme femme mari enfant enfants garçon fille père mère maman papa fils frère
    sœur ami amie amis famille maison chambre porte table ville rue place poste gare
    train voiture bateau chemin monde vie mort main tête yeux cœur dieu ciel
    chose choses mot nom argent lettre livre musique théâtre orchestre chanson
    eau vin café thé pain verre gâteau glace bras pied chien cheval un deux
    trois quatre cinq six sept huit neuf dix onze douze quinze vingt trente cent
    mille demi quart là-bas près loin gauche droite haut bas dehors dedans ah oh
    eh hein ça cela celui celle ceux mon-dieu magnifique charmant excellent
    parfait dommage malheureusement surtout alors ensuite puis enfin bientôt
    tard tôt vite doucement attention silence moment instant besoin peur faim
    soif raison tort chaud froid poisson viande poulet canard riz soupe légumes fruit
    fruits fromage beurre sucre allemagne hambourg italie venise rome
    poivron tomate oignon sole filet carte addition assiette bouteille`,
  it: `
    io tu lui lei noi voi loro mi ti si ci vi me te se ce ve sé lo la li le gli ne il i
    un uno una l~ n~ un~ d~ c~ s~ m~ t~ v~ dell~ all~ dall~ nell~ sull~ quell~
    quest~ dov~ com~ cos~ mezz~ tutt~ quant~ bell~ nient~ del dello della dei
    degli delle al allo alla ai agli alle dal dalla dai dalle nel nella nei
    nelle sul sulla sui sulle di a da in con su per tra fra e ed o ma se che chi
    cosa cose come dove quando quanto quanta quanti quante perché quale quali
    questo questa questi queste quello quella quelli quelle quel quei mio mia
    miei mie tuo tua tuoi suo sua suoi sue nostro nostra nostri vostro vostra
    loro non no sì anche ancora già mai sempre spesso ora adesso oggi domani
    ieri stasera stamattina sera mattina notte giorno giorni settimana mese anno
    anni ora ore minuti tempo volta volte qui qua lì là ecco eccoci sono sei è
    siamo siete era ero erano eravamo sarà sarei sarebbe stato stata stati
    essere ho hai ha abbiamo avete hanno aveva avevo avevano avrà avrei avuto
    avere faccio fai fa facciamo fate fanno fatto fare farò vado vai va andiamo
    andate vanno andare andato andata vengo vieni viene venite vengono venire
    venuto posso puoi può possiamo potete possono potrei potrebbe potere voglio
    vuoi vuole vogliamo volete vogliono vorrei vorrebbe volere devo devi deve
    dobbiamo dovete devono dovrei dovrebbe dovere so sai sa sappiamo sapete
    sanno sapere dico dici dice diciamo dite dicono detto dire dimmi vedo vedi
    vede vedete vedere visto vista sento senti sente sentite sentire sentito
    parlo parli parla parlate parlare do dai dà date dare dato sto stai sta
    stiamo state stanno stare metti mettere messo prendo prendi prendete
    prendere preso lascia lasciate lasciare porto porta portate portare portato
    guarda guardate guardare aspetta aspettate aspettare credo credi crede penso
    pensi pensare capisco capisci capito capire conosco conosce conoscete
    mangia mangiare mangiate bere bevi bevete dormire chiama chiamo chiami
    chiamate piace piacere piacerebbe scusa scusi scusate grazie prego favore
    buongiorno buonasera buonanotte arrivederci ciao benvenuto benvenuta
    benvenuti signore signora signori
    signor signorina madama bene benissimo male meglio peggio molto molta molti poco
    po' troppo tanto tanti più meno così pure proprio solo soltanto quasi forse certo
    certamente davvero veramente subito presto tardi piano forte insieme fuori
    dentro sopra sotto dietro davanti vicino lontano tutto tutta tutti tutte
    niente nulla nessuno qualcuno qualcosa ogni altro altra altri altre stesso
    stessa buono buona buoni bello bella belli belle bellissimo bellissima
    grande grandi piccolo piccola nuovo nuova vecchio vecchia primo prima ultimo
    ultima vero vera bravo brava bravi caro cara pronto pronta stanco stanca
    contento contenta uomo donna marito moglie padre madre papà mamma figlio
    figlia figli figlie fratello sorella ragazzo ragazza ragazzi bambino bambina
    bambini nonno nonna zio zia amico amica amici famiglia casa camera letto
    tavolo città paese strada piazza stazione treno carro mare monte sole terra
    mondo vita morte mano testa occhi cuore dio madonna gente nome parola soldi
    lettera libro musica teatro orchestra canzone banda acqua vino caffè pane
    pasta pesce carne formaggio frutta cane cavallo gatto due tre quattro cinque
    sette nove dieci undici dodici venti trenta cento mille mezzo mezza
    lire allora dunque quindi però invece infatti cioè magari purtroppo appena
    oh ah eh beh be' maestro permesso attenzione aiuto bisogno paura fame sete
    freddo caldo zitto zitta seduto seduta seduti siediti sedetevi evviva viva delizioso
    fermo ferma fermi fermate stupendo incredibile magnifico perfetto esatto giusto
    germania amburgo venezia napoli roma milano`,
  en: `
    i you he she it we they me him her us them my your his its our their mine
    yours the a an this that these those what who whom whose which where when
    why how and or but because if than then so as of at by for from in into on
    onto out over to up down with without about after before between through
    under again is am are was were be been being isn~ aren~ wasn~ weren~ i~ you~
    he~ she~ it~ we~ they~ that~ what~ there~ where~ who~ let~ have has had
    haven~ hasn~ hadn~ do does did done don~ doesn~ didn~ will would won~
    wouldn~ can could can't couldn~ should shouldn~ may might must ain~ not no
    yes yeah oh well now here there today tomorrow yesterday tonight morning
    evening night day days week year years time go goes going gone went come
    comes coming came get got gets give gave take took make made say says said
    tell told ask asked know knew known think thought see saw seen look looks
    looking want wanted need like love feel understand understood find found keep let leave left put
    call called talk talking speak wait believe hear heard help mean try work
    play eat drink sleep sit stand hold read write written married something
    anything nothing everything someone anyone everybody nobody all any some
    each every other another much many more most little few very too just only
    really quite still already always never ever maybe perhaps sure right wrong
    good better best bad great nice fine old new big small long first last next
    own same sorry please thank thanks welcome hello goodbye sir madam mister lady
    gentlemen dear darling man men woman women boy girl child children father
    mother brother sister son daughter wife husband friend friends people name
    house home room door bed table street town world life hand hands head eyes
    face heart god money word words letter book music song water wine coffee tea
    bread one two three four five six seven eight nine ten hundred dollars half
    o'clock whatever anyway away back off around together enough quarter
    chance`,
  nl: `
    ik jij je u hij zij ze het wij we jullie mij me jou hem haar ons hun hen
    mijn jouw zijn onze een de dit dat deze die wat wie waar wanneer waarom hoe
    welke en of maar want omdat als dan dus toch ook nog al wel niet geen ja nee
    nou hoor even eens weer altijd nooit nu straks later vandaag morgen gisteren
    avond nacht dag dagen week jaar tijd uur keer hier daar er naar van voor met
    zonder op aan in uit bij over onder door tegen tot tussen na om te toen ben
    bent is waren was geweest heb hebt heeft hebben had hadden gehad word wordt
    worden werd kan kun kunt kunnen kon konden moet moeten moest wil wilt willen
    wilde zal zult zullen zou zouden mag mogen doe doet doen gedaan deed ga gaat
    gaan gegaan ging kom komt komen gekomen kwam zeg zegt zeggen gezegd zei zie
    ziet zien gezien zag weet weten wist denk denkt denken dacht geef geeft
    geven neem nemen laat laten blijf blijven sta staat staan zit zitten ligt
    liggen hoort horen spreken spreek praten vraag vragen wacht wachten vind
    vindt vinden eet eten drinken slapen spelen schrijven lezen begrijp begrijpt
    graag goed goede beter best mooi mooie lekker leuk lief klein kleine groot
    grote nieuw nieuwe oud oude eerste laatste volgende veel weinig meer minder
    genoeg heel erg zo alleen samen misschien natuurlijk echt zeker precies
    eigenlijk eindelijk helaas sorry dank bedankt alstublieft alsjeblieft spijt
    ach dag goedemorgen goedenavond meneer mevrouw juffrouw man vrouw kind kinderen
    jongen jongens meisje meisjes vader moeder broer zus zoon dochter vriend
    mensen huis kamer deur bed tafel stad straat weg geld woord naam hand hoofd
    ogen gezicht hart god muziek water wijn koffie thee brood melk twee drie
    vier vijf zes zeven acht negen tien niets niemand iets iemand alles iedereen
    andere juist nu eenmaal duits nederlands vlees`,
  sv: `
    jag du han hon den det vi ni de dem mig dig honom henne oss er min mitt mina
    din ditt dina sin sitt sina hennes vår vårt våra en ett denna detta
    dessa vad vem var när varför hur vilken och eller men för att om eftersom än
    så då också bara ännu redan inte ingen inget nej ja jo jaha alltid aldrig nu
    snart senare idag imorgon igår kväll natt dag dagar vecka år tid klocka gång
    här där hit dit till från av med utan på i ur vid över under genom mot
    mellan efter före innan är var varit vara blir bli blev har hade haft ska
    skall skulle kan kunde måste vill ville får fick gör göra gjort gjorde går
    gå gick kommer komma kom säger säga sa sagt ser se såg sett vet veta visste
    tror tänker tycker ge ger tar ta tog låt låta stannar står sitter ligger hör
    höra talar tala pratar fråga vänta behöver hitta äta dricka sova spela
    skriva läsa förstår gärna tack snälla förlåt ursäkta hej adjö god godmorgon
    bra bättre bäst dålig fin fint vacker liten litet lilla små stor stort stora
    ny nytt nya gammal gamla första sista nästa mycket lite mer mindre nog helt
    ganska ensam tillsammans kanske naturligtvis verkligen säker precis äntligen
    tyvärr herr fru fröken man kvinna barn pojke flicka far mor pappa mamma bror
    syster son dotter vän människor hus hem rum dörr säng bord stad gata väg
    pengar ord namn hand huvud ögon hjärta gud musik vatten vin kaffe bröd mjölk
    två tre fyra fem sex sju åtta nio tio allt alla något någon några varmt
    kallt åt`,
  la: `
    in nomine patris et filii filio spiritus spiritui spiritum sancti sancto
    amen ave gratia plena dominus domini domine tecum benedicta tu mulieribus
    benedictus fructus ventris tui iesus jesus sancta sanctus mater dei ora pro
    nobis peccatoribus nunc hora mortis nostrae pater noster qui es caelis
    coelis sanctificetur nomen tuum adveniat regnum fiat voluntas tua sicut
    caelo terra panem nostrum quotidianum hodie dimitte debita nostra nos
    dimittimus debitoribus nostris ne inducas tentationem sed libera malo gloria
    patri erat principio semper saecula saeculorum deo gratias vobiscum cum
    spiritu tuo kyrie eleison christe agnus tollis peccata mundi miserere dona
    pacem credo unum deum patrem omnipotentem factorem caeli terrae visibilium
    omnium invisibilium confiteor omnipotenti mea culpa maxima laudetur christus
    aeternum aeterna requiem aeternam eis lux perpetua luceat requiescat pace
    ite missa est sursum corda habemus oremus orate fratres suscipiat
    sacrificium manibus tuis laudem utilitatem quoque totiusque ecclesiae suae
    meum corpus sanguis non sum dignus intres tectum dic verbo sanabitur anima
    te deus homo hoc quod per omnia veni creator dies irae illa stabat dolorosa
    lauda anno alma vera ergo sine quia quam cor meus salve regina magnificat`,
  // Neapolitan
  nap: `
    'o 'a 'e 'u o' 'sto 'sta 'sti 'ste stu nu na n~ ll~ ncopp~ dint~ nun cu pe'
    ca chillo chella chille chelle chello chillu chisto chesta chiste cheste
    chesto chistu isso essa lloro nuje vuje mme tte nce m'ce so' si' simmo site
    songo sò stongo staje stace stammo tengo tene tenimmo tenite teneno aggio
    aggi~ aggia haje hê avimmo avimma avimm~ avite hanno adda add~ avev~ faccio
    faje facimmo facite fà vaco vaje jammo jamme jate jì ì jucà juto juta jute
    vengo vene vien~ venimmo venì vuò vo' vulimmo vulite vonno vulesse vulevo vuleva
    pozzo pò putimmo putite ponno saccio saje sape sapite dico diceno ditto
    dicere dicette parlà magnà magno magne magna vevere durmì vedé vede vedite
    sentì sentuto siente capì capisce pecché quanno addò addu comme accussì
    cchiù maje sempe mo' ajere dimane oje stammatina ccà accà llà ncoppa 'ncoppa
    dinto fore arreto nnanze nfaccia mmiezo appriesso guagliò guaglio' guaglione
    guagliuna guagliune guagliù piccerella piccerillo criatura criature femmena
    femmene ommo uommene signò signo' zi' mammà mammeta pateto nonnà nonnò
    nisciuno nisciuna nisciun quaccuno quaccosa quacche assaje overo overamente
    ato ata ate juorno juorne vota tiempo munno viecchio viecchie gruosso grossa
    ppane ffuoco chiano uocchie uocchio mmano mmane capa pere statte vattenne
    trase trasette scinne pigliate piglià pigliaje pigliato piglio damme dimme
    famme lassa lassame siente guardateme bonasera bongiorno sulo sulamente core
    malamente alluccà tuccà lavà scurdà purtà bbuono bbona bbello bbuò bbene
    mastro muorto muorte puorto suonno suojo nuosto nosta vuosto voste tuojo
    toja cuntento cuntenta luntano luntana napule 'ncampagna 'mparato tiè tè
    assettate assèttate arrepusateve jesce curre cammenà scola pure uorco uorche
    guaio guaje addore pòrtate pòrtame coce`,
  // Venetian
  vec: `
    xe gera la i un co par sto mi ti lu ela nialtri vialtri lori ghe ga
    gà go gò g~ gh~ semo sè son vegno vien vegnì vegnìo ndemo andemo vago fasso
    femo fazo digo dise disi magnar magnà magnemo magna bever vedemo vedo varda
    vardà vardè saver savè pol podemo voio vogio vol volemo parché desso ancuo
    doman matina qua zo fora drio vissin tuto tuti tuta tute gnente nissun
    qualcossa cossa massa pì megio manco anca ben bon bona beo bela brao grando
    granda picolo picola putelo putela puteo putea tosa toso fio fia fioi mama
    pare mare fradelo sorela nono nona barba amigo amighi siora sior
    paron parona barca batelo canal aqua vin pan pesse ocio ciapa ciapi ciapo
    speta spetè ciò sonar cantar zogar zogà rivà rivar note sete cità za me te
    benvegnùi benvegnùo benvegnùa insegnime piase dame damela fàlo anara zaleti gondoleta menà`,
  // The dialects of Bavaria and Austria
  bar: `
    i mi mia mir eich eahm eahna de des dees a an oa oan oana oans aa san
    sans is hob hobt ham hams host hod hot habts g~ b~ s' 's samma simma
    kimmt kemma kumm kimm gengan geht's mog mogst mecht mechst woaß woast wos
    wia net ned nix nimma vui aufm nei nauf außi eini umma dahoam heid heit
    scho hoit gell jo fei freili freilich grüaß griaß servus pfiat pfüat
    bua buam madl dirndl leit kloa kloane zwoa guad schee schmarrn naa nacha
    oiso oida ois amoi gnä' kriag bissl bisserl vergelt~ glebt sagn mach`
}
