// Inhoud van de detailpagina's per resintype (NL en EN). Bedragen en aantallen staan als plaatshouder
// en worden ingevuld vanuit lib/resin-pricing.ts en lib/resin-catalog.ts:
// {rate} prijs per cm³, {from} prijs voor 1 miniatuur, {colors} aantal kleuren, {setup} setup per opdracht.
// Feiten enkel uit de vault, de Anycubic-wiki en de Anycubic-winkel; geen verzonnen specificaties.
import type { ResinKey } from "@/lib/resin-catalog"

export type ResinDetailKey = Exclude<ResinKey, "FLEXIBLE">

export type ResinDetailCopy = {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  /** Kernantwoord (GEO): wat, voor wie, prijsbasis, binnen ±200 tekens. */
  lead: string
  benefits: string[]
  stockLabel: string
  stockValue: string
  whenTitle: string
  when: string[]
  notTitle: string
  notFor: string[]
  finishTitle: string
  finish: string[]
  faq: { q: string; a: string }[]
  cta: string
  serviceName: string
}

/** Kenmerken voor de vergelijkingstabel (alle types naast elkaar, huidige uitgelicht). */
export type ResinTraits = { detail: string; toughness: string; typical: string }

export const RESIN_DETAIL_ORDER: ResinDetailKey[] = ["STANDARD", "ABS_LIKE", "HIGH_DETAIL", "SPECIALTY"]

export const RESIN_TRAITS: Record<"nl" | "en", Record<ResinDetailKey, ResinTraits>> = {
  nl: {
    STANDARD: { detail: "Zeer fijn", toughness: "Hard, eerder bros", typical: "Decor, displays, kijkmodellen" },
    ABS_LIKE: { detail: "Zeer fijn", toughness: "Taaier bij dunne delen", typical: "Miniaturen, figuren, prototypes" },
    HIGH_DETAIL: { detail: "Gemaakt voor de fijnste details", toughness: "Hard, eerder bros", typical: "Verzamelfiguren, gravures, masters" },
    SPECIALTY: { detail: "Fijn, afhankelijk van de resin", toughness: "Transparant, taai of slijtvast", typical: "Projecten met een speciale eis" },
  },
  en: {
    STANDARD: { detail: "Very fine", toughness: "Hard, rather brittle", typical: "Decor, displays, look-alike models" },
    ABS_LIKE: { detail: "Very fine", toughness: "Tougher on thin parts", typical: "Miniatures, figures, prototypes" },
    HIGH_DETAIL: { detail: "Made for the finest details", toughness: "Hard, rather brittle", typical: "Collector figures, engravings, masters" },
    SPECIALTY: { detail: "Fine, depending on the resin", toughness: "Clear, tough or wear resistant", typical: "Projects with a special requirement" },
  },
}

export const RESIN_DETAIL_COPY: Record<"nl" | "en", Record<ResinDetailKey, ResinDetailCopy>> = {
  nl: {
    STANDARD: {
      metaTitle: "Standard resin 3D printen: scherp en voordelig | X3DPrints",
      metaDescription: "Standard resin 3D printen in Herzele: haarscherp detail aan de laagste prijs, {rate} per cm³. Voor decor, displays en schaalmodellen, in {colors} kleuren.",
      eyebrow: "Resin materiaal",
      h1: "Standard resin: haarscherp detail aan de laagste prijs",
      lead: "Standard resin is de voordeligste resin voor 3D printen: lagen van 0,05 mm en een glad oppervlak, aan {rate} per cm³ plus {setup} setup. Ideaal voor decor, displays en schaalmodellen.",
      benefits: [
        "De laagste prijs per cm³ van alle resins",
        "Glad oppervlak, laaglijnen nauwelijks zichtbaar",
        "In {colors} kleuren, ook doorschijnend",
        "Een kleine miniatuur al vanaf {from}",
      ],
      stockLabel: "kleuren",
      stockValue: "{colors} leverbaar",
      whenTitle: "Wanneer kies je standard resin?",
      when: [
        "Decoratieve stukken, beeldjes en displays",
        "Schaalmodellen en maquettes die niet belast worden",
        "Kijkmodellen en vormstudies van een ontwerp",
        "Grotere aantallen waar de prijs per stuk telt",
      ],
      notTitle: "Kies iets anders voor",
      notFor: [
        "Heel dunne, uitstekende delen zoals speren: dan is ABS-like taaier",
        "Stukken voor buiten, in de zon of bij warmte",
        "Onderdelen die belast worden: dan is filament sterker",
      ],
      finishTitle: "Afwerking en kleur",
      finish: [
        "Standard resin print glad en strak. Grijs toont details het best en is een ideale basis om te schilderen.",
        "Wil je de print meteen in kleur, kies dan uit de leverbare kleuren, ook doorschijnend rood, blauw, groen of geel. Eén kleur per print.",
        "Elke print wordt gewassen, onder UV nagehard en ontdaan van supports. Primer aanbrengen kan als extra (vanaf € 10).",
      ],
      faq: [
        { q: "Wat kost een print in standard resin?", a: "Je betaalt {rate} per cm³ netto modelvolume plus {setup} setup per opdracht. Een kleine miniatuur heb je al vanaf {from}. Er is geen minimumprijs." },
        { q: "Wat is het verschil tussen standard resin en ABS-like resin?", a: "Allebei geven ze even fijn detail. ABS-like is taaier en breekt minder snel bij dunne delen, standard resin is voordeliger. Voor decor en kijkmodellen is standard ideaal, voor miniaturen met dunne wapens raad ik ABS-like aan." },
        { q: "Is standard resin breekbaar?", a: "Standard resin is hard maar brosser dan ABS-like of filament. Een stevig beeldje of model is geen probleem; heel dunne uitstekende delen kunnen breken als ze vallen." },
        { q: "In welke kleuren kan standard resin?", a: "In {colors} kleuren uit het gamma van Anycubic: grijs, zwart, wit, beige, roodbruin, transparant en doorschijnend rood, blauw, groen, geel of rookzwart. Eén kleur per print." },
        { q: "Kan een print in standard resin buiten staan?", a: "Liever niet. UV-licht blijft resin uitharden, waardoor die verkleurt en brosser wordt. Voor buiten kies je beter filament in ASA of PETG." },
      ],
      cta: "Vraag je print in standard resin aan",
      serviceName: "Standard resin 3D printen",
    },
    ABS_LIKE: {
      metaTitle: "ABS-like resin 3D printen: taai en fijn detail | X3DPrints",
      metaDescription: "ABS-like resin 3D printen in Herzele: taaier bij dunne details, ideaal voor miniaturen. {rate} per cm³ plus setup. Grijs en zwart op voorraad.",
      eyebrow: "Resin materiaal",
      h1: "ABS-like resin: fijn detail dat een stootje verdraagt",
      lead: "ABS-like resin is een taaiere resin: dunne zwaarden, randen en antennes breken minder snel, met hetzelfde fijne detail. Voor miniaturen en figuren, aan {rate} per cm³ plus {setup} setup.",
      benefits: [
        "Taaier bij dunne delen: minder breuk bij een val",
        "Even scherp detail als standard resin",
        "Grijs en zwart op voorraad, meteen printbaar",
        "Een miniatuur al vanaf {from}",
      ],
      stockLabel: "op voorraad",
      stockValue: "Grijs + zwart",
      whenTitle: "Wanneer kies je ABS-like resin?",
      when: [
        "Tabletopminiaturen met dunne wapens, speren en vleugels",
        "Figuren en bustes die je vastneemt of verplaatst",
        "Prototypes die een tik moeten kunnen hebben",
        "Stukken die je na het printen nog schuurt of boort",
      ],
      notTitle: "Kies iets anders voor",
      notFor: [
        "Stukken voor buiten, in de zon of bij warmte",
        "Contact met voedsel, speelgoed voor jonge kinderen of medisch gebruik",
        "Grote of zwaar belaste onderdelen: dan is filament sterker en voordeliger",
      ],
      finishTitle: "Afwerking en kleur",
      finish: [
        "Grijs en zwart liggen op voorraad. Grijs toont details het best en is de favoriete ondergrond van miniatuurschilders; zwart oogt meteen strak.",
        "Elke print wordt gewassen, onder UV nagehard en ontdaan van supports. Supports plaats ik zoveel mogelijk op plekken die je niet ziet.",
        "Primer aanbrengen kan als extra (vanaf € 10). Eén kleur per print: meerdere kleuren kan door delen apart te printen.",
      ],
      faq: [
        { q: "Is ABS-like resin hetzelfde als ABS-filament?", a: "Nee. ABS-like resin is een fotopolymeer dat zich na uitharden taaier gedraagt dan standard resin, vandaar de naam. Het is geen thermoplast zoals ABS-filament en kan niet tegen dezelfde warmte of buitengebruik." },
        { q: "Waarom ABS-like voor miniaturen?", a: "Miniaturen hebben dunne delen zoals wapens, staven en vleugels. ABS-like breekt daar minder snel dan standard resin, terwijl het detail even scherp blijft. De meerprijs per miniatuur is klein." },
        { q: "Wat kost een miniatuur in ABS-like resin?", a: "Je betaalt {rate} per cm³ plus {setup} setup per opdracht. Meerdere miniaturen in één opdracht delen die setup, dus hoe meer je samen laat printen, hoe voordeliger per stuk." },
        { q: "Welke kleuren zijn mogelijk?", a: "Grijs en zwart liggen op voorraad. Ook HD-grijs, wit, beige, paars, transparant en doorschijnend blauw, groen of geel zijn leverbaar. Eén kleur per print." },
        { q: "Kan ik een print in ABS-like resin schilderen?", a: "Ja. Grijs is een ideale basis. Ontvet de print en gebruik een primer voor acrylverf; primer aanbrengen kan ik ook voor je doen." },
      ],
      cta: "Vraag je print in ABS-like resin aan",
      serviceName: "ABS-like resin 3D printen",
    },
    HIGH_DETAIL: {
      metaTitle: "High Detail resin 3D printen: fijnste details | X3DPrints",
      metaDescription: "High Detail resin 3D printen in Herzele: 16K-resin voor de fijnste details, texturen en gravures. {rate} per cm³. Voor verzamelfiguren en masters.",
      eyebrow: "Resin materiaal",
      h1: "High Detail resin: voor wie elk detail wil zien",
      lead: "High Detail resin is 16K-resin van Anycubic, gemaakt voor de fijnste details: gezichten, texturen en gravures. Ideaal voor verzamelfiguren en mastermodellen, aan {rate} per cm³ plus {setup} setup.",
      benefits: [
        "Gemaakt voor de fijnste details en texturen",
        "Mooie, rustige kleuren: van ijswit tot oranjerood",
        "Perfect als master voor een mal of afgietsel",
        "Elk bestand persoonlijk nagekeken, prijs vooraf",
      ],
      stockLabel: "kleuren",
      stockValue: "{colors} leverbaar",
      whenTitle: "Wanneer kies je High Detail resin?",
      when: [
        "Verzamelfiguren en displaystukken die van dichtbij bekeken worden",
        "Portretten en bustes met fijne gezichtstrekken",
        "Reliëf, gravures en fijne tekst",
        "Mastermodellen voor een siliconen mal of afgietsel",
      ],
      notTitle: "Kies iets anders voor",
      notFor: [
        "Dunne, uitstekende delen die een stoot moeten verdragen: dan is ABS-like taaier",
        "Stukken voor buiten, in de zon of bij warmte",
        "Eenvoudige kijkmodellen: dan is standard resin voordeliger",
      ],
      finishTitle: "Afwerking en kleur",
      finish: [
        "High Detail resin bestaat in donkergrijs, blauwgrijs, ijswit, lichtbeige en oranjerood. De grijze tinten tonen fijne details het best.",
        "Elke print wordt gewassen, onder UV nagehard en ontdaan van supports. Bij fijne figuren plaats ik de supports zoveel mogelijk aan de achterkant.",
        "Primer aanbrengen kan als extra (vanaf € 10). Eén kleur per print.",
      ],
      faq: [
        { q: "Wat is 16K-resin?", a: "16K Standard Resin is een resin van Anycubic die gemaakt is voor printers met heel fijne pixels, voor de fijnste details en texturen. Op mijn site heet die categorie High Detail." },
        { q: "Is het verschil met standard resin zichtbaar?", a: "Bij gewone stukken is het verschil klein. Bij fijne gezichten, texturen en gravures die je van dichtbij bekijkt, kies je voor High Detail. Twijfel je, stuur je bestand: ik zeg je eerlijk of het de meerprijs waard is." },
        { q: "Wat kost een print in High Detail resin?", a: "Je betaalt {rate} per cm³ netto modelvolume plus {setup} setup per opdracht. Er is geen minimumprijs." },
        { q: "In welke kleuren kan High Detail resin?", a: "Donkergrijs, blauwgrijs, ijswit, lichtbeige en oranjerood. Eén kleur per print." },
        { q: "Kan ik een master laten printen voor een siliconen mal?", a: "Ja. Een glad, gedetailleerd model in High Detail resin is een goede basis voor een mal. Vermeld het in je aanvraag, dan let ik extra op de ligging en de supports." },
      ],
      cta: "Vraag je print in High Detail resin aan",
      serviceName: "High Detail resin 3D printen",
    },
    SPECIALTY: {
      metaTitle: "Transparante en speciale resin 3D printen | X3DPrints",
      metaDescription: "Transparante en speciale resin 3D printen in Herzele: kristalhelder, slijtvast of in huidtint. Vanaf {rate} per cm³, na kort persoonlijk overleg.",
      eyebrow: "Resin materiaal",
      h1: "Specialty resin: transparant, slijtvast of met een speciale eis",
      lead: "Specialty resin is resin voor een speciale eis: kristalhelder transparant, slijtvast of met een fijne textuur. Vanaf {rate} per cm³ plus {setup} setup, altijd na kort overleg over je project.",
      benefits: [
        "Kristalheldere, transparante prints",
        "Slijtvaste resin voor bewegende onderdelen",
        "Persoonlijk advies: ik kies de juiste resin voor jouw eis",
        "Elk bestand nagekeken, prijs vooraf",
      ],
      stockLabel: "prijs",
      stockValue: "vanaf {rate} / cm³",
      whenTitle: "Wanneer kies je specialty resin?",
      when: [
        "Transparante stukken: lampenkappen, lenzen als decor, kristalheldere figuren",
        "Lichtdoorlatende onderdelen en displays",
        "Bewegende of klikkende onderdelen die slijtvast moeten zijn",
        "Figuren in een huidtint of met een fijne oppervlaktetextuur",
      ],
      notTitle: "Goed om te weten",
      notFor: [
        "Transparant vraagt extra nawerk: elk stuk wordt helder gemaakt na het printen",
        "Niet voor contact met voedsel of medisch gebruik",
        "Niet voor buiten, in de zon of bij warmte",
      ],
      finishTitle: "Nawerk voor transparante prints",
      finish: [
        "Transparante resin komt mat uit de printer. Om ze helder te krijgen, werk ik elk stuk na volgens de werkwijze van Anycubic voor High Clear Resin, met een dunne laag resin en opnieuw uitharden.",
        "Dat vraagt meer tijd dan een gewone print. Daarom bespreek ik transparante opdrachten altijd eerst met je.",
        "Specialty-kleuren: kristalhelder en vijf huidtinten in slijtvaste BJD-resin. Eén kleur per print.",
      ],
      faq: [
        { q: "Kan je kristalhelder transparant printen?", a: "Ja, met High Clear Resin. Na het printen werk ik elk stuk na om het helder te krijgen. Dat vraagt extra tijd, daarom bespreek ik transparante opdrachten eerst met je." },
        { q: "Wat kost specialty resin?", a: "Vanaf {rate} per cm³ netto modelvolume plus {setup} setup per opdracht. Omdat het nawerk per resin verschilt, krijg je altijd een prijs op maat na kort overleg." },
        { q: "Welke specialty resins zijn er?", a: "Onder meer kristalheldere High Clear Resin, slijtvaste BJD-resin in huidtinten, textuurresin en snelle resin. Ik kies de juiste voor jouw eis." },
        { q: "Is een transparante resinprint zo helder als glas?", a: "Na nawerk wordt een transparante print helder, maar niet optisch perfect zoals glas. Volgens Anycubic vergeelt transparante resin eerst wat en trekt die in het donker weer bij." },
        { q: "Is specialty resin geschikt voor buiten of voedsel?", a: "Nee. Ook specialty resins horen niet buiten, in de zon of bij warmte, en zijn niet bedoeld voor contact met voedsel of medisch gebruik." },
      ],
      cta: "Bespreek je specialty-project",
      serviceName: "Specialty resin 3D printen",
    },
  },
  en: {
    STANDARD: {
      metaTitle: "Standard resin 3D printing: sharp and affordable | X3DPrints",
      metaDescription: "Standard resin 3D printing in Herzele, Belgium: razor-sharp detail at the lowest price, {rate} per cm³. For decor, displays and scale models, {colors} colours.",
      eyebrow: "Resin material",
      h1: "Standard resin: razor-sharp detail at the lowest price",
      lead: "Standard resin is the most affordable resin for 3D printing: 0.05 mm layers and a smooth surface, at {rate} per cm³ plus {setup} setup. Ideal for decor, displays and scale models.",
      benefits: [
        "The lowest price per cm³ of all resins",
        "Smooth surface, layer lines barely visible",
        "In {colors} colours, translucent too",
        "A small miniature from just {from}",
      ],
      stockLabel: "colours",
      stockValue: "{colors} available",
      whenTitle: "When to choose standard resin?",
      when: [
        "Decorative pieces, statues and displays",
        "Scale models and dioramas that carry no load",
        "Look-alike models and form studies of a design",
        "Larger quantities where the price per piece counts",
      ],
      notTitle: "Choose something else for",
      notFor: [
        "Very thin, protruding parts like spears: ABS-like is tougher",
        "Parts for outdoors, in the sun or near heat",
        "Parts under load: filament is stronger",
      ],
      finishTitle: "Finish and colour",
      finish: [
        "Standard resin prints smooth and crisp. Grey shows detail best and is an ideal base for painting.",
        "Want the print in colour straight away? Choose from the available colours, translucent red, blue, green or yellow too. One colour per print.",
        "Every print is washed, post-cured under UV and cleaned of supports. Primer can be added as an extra (from € 10).",
      ],
      faq: [
        { q: "What does a print in standard resin cost?", a: "You pay {rate} per cm³ of net model volume plus {setup} setup per order. A small miniature starts at {from}. There is no minimum price." },
        { q: "What is the difference between standard and ABS-like resin?", a: "Both give equally fine detail. ABS-like is tougher and breaks less easily on thin parts, standard resin is more affordable. Standard is ideal for decor and display models, for miniatures with thin weapons I recommend ABS-like." },
        { q: "Is standard resin fragile?", a: "Standard resin is hard but more brittle than ABS-like or filament. A sturdy statue or model is no problem; very thin protruding parts can break when dropped." },
        { q: "Which colours does standard resin come in?", a: "In {colors} colours from the Anycubic range: grey, black, white, beige, crimson clay, clear and translucent red, blue, green, yellow or smoky black. One colour per print." },
        { q: "Can a standard resin print go outdoors?", a: "Better not. UV light keeps curing resin, so it discolours and becomes more brittle. For outdoor use, filament in ASA or PETG is the better choice." },
      ],
      cta: "Request your print in standard resin",
      serviceName: "Standard resin 3D printing",
    },
    ABS_LIKE: {
      metaTitle: "ABS-like resin 3D printing: tough fine detail | X3DPrints",
      metaDescription: "ABS-like resin 3D printing in Herzele, Belgium: tougher on thin details, ideal for miniatures. {rate} per cm³ plus setup. Grey and black in stock.",
      eyebrow: "Resin material",
      h1: "ABS-like resin: fine detail that can take a knock",
      lead: "ABS-like resin is a tougher resin: thin swords, edges and antennas break less easily, with the same fine detail. For miniatures and figures, at {rate} per cm³ plus {setup} setup.",
      benefits: [
        "Tougher on thin parts: fewer breaks when dropped",
        "Just as sharp as standard resin",
        "Grey and black in stock, ready to print",
        "A miniature from just {from}",
      ],
      stockLabel: "in stock",
      stockValue: "Grey + black",
      whenTitle: "When to choose ABS-like resin?",
      when: [
        "Tabletop miniatures with thin weapons, spears and wings",
        "Figures and busts you handle or move around",
        "Prototypes that need to survive a knock",
        "Parts you still sand or drill after printing",
      ],
      notTitle: "Choose something else for",
      notFor: [
        "Parts for outdoors, in the sun or near heat",
        "Contact with food, toys for young children or medical use",
        "Large or heavily loaded parts: filament is stronger and cheaper",
      ],
      finishTitle: "Finish and colour",
      finish: [
        "Grey and black are in stock. Grey shows detail best and is the favourite base of miniature painters; black looks sleek straight away.",
        "Every print is washed, post-cured under UV and cleaned of supports. I place supports where you will not see them whenever possible.",
        "Primer can be added as an extra (from € 10). One colour per print: more colours is possible by printing parts separately.",
      ],
      faq: [
        { q: "Is ABS-like resin the same as ABS filament?", a: "No. ABS-like resin is a photopolymer that behaves tougher than standard resin after curing, hence the name. It is not a thermoplastic like ABS filament and cannot handle the same heat or outdoor use." },
        { q: "Why ABS-like for miniatures?", a: "Miniatures have thin parts such as weapons, staffs and wings. ABS-like breaks less easily there than standard resin, while the detail stays just as sharp. The extra cost per miniature is small." },
        { q: "What does a miniature in ABS-like resin cost?", a: "You pay {rate} per cm³ plus {setup} setup per order. Several miniatures in one order share that setup, so the more you print together, the cheaper per piece." },
        { q: "Which colours are possible?", a: "Grey and black are in stock. HD grey, white, beige, purple, clear and translucent blue, green or yellow are available too. One colour per print." },
        { q: "Can I paint a print in ABS-like resin?", a: "Yes. Grey is an ideal base. Degrease the print and use a primer for acrylic paint; I can also apply primer for you." },
      ],
      cta: "Request your print in ABS-like resin",
      serviceName: "ABS-like resin 3D printing",
    },
    HIGH_DETAIL: {
      metaTitle: "High Detail resin 3D printing: finest detail | X3DPrints",
      metaDescription: "High Detail resin 3D printing in Herzele, Belgium: 16K resin for the finest details, textures and engravings. {rate} per cm³. For collector figures and masters.",
      eyebrow: "Resin material",
      h1: "High Detail resin: for when you want to see every detail",
      lead: "High Detail resin is Anycubic's 16K resin, made for the finest details: faces, textures and engravings. Ideal for collector figures and master models, at {rate} per cm³ plus {setup} setup.",
      benefits: [
        "Made for the finest details and textures",
        "Calm, refined colours: from ice white to orange red",
        "Perfect as a master for a mould or cast",
        "Every file checked personally, price upfront",
      ],
      stockLabel: "colours",
      stockValue: "{colors} available",
      whenTitle: "When to choose High Detail resin?",
      when: [
        "Collector figures and display pieces seen up close",
        "Portraits and busts with fine facial features",
        "Relief, engravings and fine text",
        "Master models for a silicone mould or cast",
      ],
      notTitle: "Choose something else for",
      notFor: [
        "Thin, protruding parts that must survive a knock: ABS-like is tougher",
        "Parts for outdoors, in the sun or near heat",
        "Simple display models: standard resin is more affordable",
      ],
      finishTitle: "Finish and colour",
      finish: [
        "High Detail resin comes in sky grey, blue mist grey, ice white, light beige and orange red. The grey shades show fine details best.",
        "Every print is washed, post-cured under UV and cleaned of supports. On fine figures I place supports at the back whenever possible.",
        "Primer can be added as an extra (from € 10). One colour per print.",
      ],
      faq: [
        { q: "What is 16K resin?", a: "16K Standard Resin is an Anycubic resin made for printers with very fine pixels, for the finest details and textures. On my site this category is called High Detail." },
        { q: "Is the difference with standard resin visible?", a: "On ordinary parts the difference is small. For fine faces, textures and engravings seen up close, choose High Detail. Not sure? Send your file and I will tell you honestly whether it is worth the extra cost." },
        { q: "What does a print in High Detail resin cost?", a: "You pay {rate} per cm³ of net model volume plus {setup} setup per order. There is no minimum price." },
        { q: "Which colours does High Detail resin come in?", a: "Sky grey, blue mist grey, ice white, light beige and orange red. One colour per print." },
        { q: "Can I have a master printed for a silicone mould?", a: "Yes. A smooth, detailed model in High Detail resin is a good basis for a mould. Mention it in your request and I will pay extra attention to orientation and supports." },
      ],
      cta: "Request your print in High Detail resin",
      serviceName: "High Detail resin 3D printing",
    },
    SPECIALTY: {
      metaTitle: "Clear and specialty resin 3D printing | X3DPrints",
      metaDescription: "Clear and specialty resin 3D printing in Herzele, Belgium: crystal clear, wear resistant or skin tone. From {rate} per cm³, after a short personal talk.",
      eyebrow: "Resin material",
      h1: "Specialty resin: clear, wear resistant or with a special requirement",
      lead: "Specialty resin is resin for a special requirement: crystal clear, wear resistant or with a fine texture. From {rate} per cm³ plus {setup} setup, always after a short talk about your project.",
      benefits: [
        "Crystal clear, transparent prints",
        "Wear-resistant resin for moving parts",
        "Personal advice: I choose the right resin for your requirement",
        "Every file checked, price upfront",
      ],
      stockLabel: "price",
      stockValue: "from {rate} / cm³",
      whenTitle: "When to choose specialty resin?",
      when: [
        "Clear parts: lampshades, decorative lenses, crystal clear figures",
        "Light-transmitting parts and displays",
        "Moving or clicking parts that need to be wear resistant",
        "Figures in a skin tone or with a fine surface texture",
      ],
      notTitle: "Good to know",
      notFor: [
        "Clear prints need extra post-processing: every part is made clear after printing",
        "Not for contact with food or medical use",
        "Not for outdoors, in the sun or near heat",
      ],
      finishTitle: "Post-processing for clear prints",
      finish: [
        "Clear resin comes off the printer matte. To make it clear, I finish every part following Anycubic's method for High Clear Resin, with a thin layer of resin and curing again.",
        "That takes more time than a normal print. That is why I always discuss clear jobs with you first.",
        "Specialty colours: crystal clear and five skin tones in wear-resistant BJD resin. One colour per print.",
      ],
      faq: [
        { q: "Can you print crystal clear?", a: "Yes, with High Clear Resin. After printing I finish every part to make it clear. That takes extra time, so I discuss clear jobs with you first." },
        { q: "What does specialty resin cost?", a: "From {rate} per cm³ of net model volume plus {setup} setup per order. Because post-processing differs per resin, you always get a custom price after a short talk." },
        { q: "Which specialty resins are there?", a: "Among others crystal clear High Clear Resin, wear-resistant BJD resin in skin tones, texture resin and high speed resin. I choose the right one for your requirement." },
        { q: "Is a clear resin print as clear as glass?", a: "After post-processing a clear print becomes transparent, but not optically perfect like glass. According to Anycubic, clear resin first yellows a little and recovers in the dark." },
        { q: "Is specialty resin suitable for outdoors or food?", a: "No. Specialty resins also do not belong outdoors, in the sun or near heat, and are not meant for contact with food or medical use." },
      ],
      cta: "Discuss your specialty project",
      serviceName: "Specialty resin 3D printing",
    },
  },
}
