# Gemeenteniconen – OpenGemeenten

Een redesign van Gemeenteniconen.nl waarbij gebruikers makkelijker
iconen kunnen vinden die ze kunnen gebruiken op gemeentelijke websites.

## Beschrijving

Tijdens sprint 2 t/m 5 van mijn opleiding Frontend Design & Development
(FDND) heb ik gewerkt aan een redesign van Gemeenteniconen.nl voor
de opdrachtgever OpenGemeenten.

Het doel van mijn website is om het voor gebruikers makkelijker te
maken om een passend icoon te vinden. Daarnaast wilde ik op de
homepage duidelijker laten zien dat Gemeenteniconen naast iconen
ook illustraties aanbiedt. Op de oorspronkelijke website was dit
namelijk minder duidelijk zichtbaar.

Ik heb eerst een ontwerp gemaakt in Figma voor mobiel, tablet en
desktop. Tijdens de verschillende sprints heb ik dit ontwerp
verder aangepast op basis van feedback van mijn opdrachtgever,
docenten en medestudenten.

![Gemeenteniconen op desktop, tablet en mobiel](assets/gemeenteniconen-responsive.jpg)

### Bekijk mijn website en ontwerp

- [Live website](https://sophieediepenmaat.github.io/fix-the-flow-interactive-website/)
- [Figma-ontwerp](https://www.figma.com/design/NOggwi5byDFAUfKMeDVg3p/Gemeenteniconen-%E2%80%93-HiFi-ontwerp)

## Functionaliteiten

Op de iconenpagina kunnen gebruikers:

- Een overzicht van 250 verschillende iconen bekijken.
- Zoeken naar een icoon op naam.
- Meerdere categorieën tegelijkertijd selecteren.
- Wisselen tussen de varianten Regular, Line, Fill en Diapositive.
- Iconen alfabetisch sorteren van A-Z en Z-A.
- Door de verschillende pagina's navigeren.
- Direct zien hoeveel iconen er gevonden zijn.

De zoekfunctie, filters, sorteerfunctie en paginanummering werken
met elkaar samen.

Als je bijvoorbeeld de categorie Afval en milieu selecteert,
worden alleen de iconen weergegeven die bij deze categorie horen.
Vervolgens kun je binnen deze resultaten verder zoeken of een
andere variant selecteren.

## Kenmerken

Voor mijn website heb ik HTML, CSS en JavaScript gebruikt. Hieronder
leg ik per techniek uit wat ik ermee heb gedaan.

### HTML

Bij het maken van mijn website heb ik geprobeerd om zoveel mogelijk
semantische HTML te gebruiken.

Ik heb bijvoorbeeld de iconenkaarten en de andere kaarten op mijn
website als lijsten opgebouwd met ul- en li-elementen, omdat het
eigenlijk gewoon verzamelingen van meerdere items zijn.

Voor de zoekfunctie gebruik ik een search-element en voor de
filters een form met fieldsets, legends, checkboxes en radio buttons.

Ook heb ik rekening gehouden met toegankelijkheid door onder andere
een skiplink, duidelijke alt-teksten, labels bij formulierelementen
en een logische koppenstructuur toe te voegen.

### CSS

Ik heb mijn website mobile first opgebouwd en gebruik media queries
om de layout aan te passen voor grotere schermen.

Voor de verschillende layouts heb ik vooral CSS Grid en Flexbox
gebruikt. Ook heb ik gebruikgemaakt van CSS nesting, custom
properties en pseudo-classes zoals :hover, :focus-visible en :checked.

Tijdens sprint 4 hebben we samen een styleguide en een gezamenlijke
stylesheet gemaakt. Deze stylesheet gebruik ik ook op mijn eigen
website, zodat de kleuren, typografie en andere onderdelen van de
huisstijl consistent blijven.

Daarnaast heb ik eigen CSS-bestanden voor de algemene styling,
de homepage en de iconenpagina.

### JavaScript

Tijdens sprint 5 heb ik mij vooral beziggehouden met het interactief
maken van de iconenpagina.

In plaats van alle 250 iconen handmatig in mijn HTML te zetten,
haal ik met fetch() de gegevens op uit het bestaande XLF-bestand
van OpenGemeenten. Met DOMParser lees ik de namen en ID's van
de iconen uit.

Daarna maak ik met JavaScript automatisch de iconenkaarten aan
en voeg ik deze toe aan het iconengrid.

Omdat er nog geen categorieën aan de iconen gekoppeld waren,
heb ik zelf een JSON-bestand gemaakt waarin staat bij welke
categorieën ieder icoon hoort.

Ook heb ik een functie gemaakt waarmee het iconengrid opnieuw
wordt opgebouwd zodra de gebruiker zoekt, filtert, sorteert
of naar een andere pagina gaat.

De paginanummering wordt automatisch berekend op basis van het
aantal gevonden iconen. Er worden negen iconen per pagina
weergegeven en maximaal vijf paginanummers tegelijk getoond.

JavaScript vond ik in het begin best lastig. Door de verschillende
functionaliteiten stap voor stap te maken en tussendoor steeds
te testen, ben ik beter gaan begrijpen hoe JavaScript werkt en
hoe ik het kan toepassen op mijn eigen website.

## Toegankelijkheid

Tijdens sprint 3 heb ik onderzoek gedaan naar de toegankelijkheid
van mijn website. Hiervoor heb ik onder andere Lighthouse,
de A11Y Project Checklist en de HTML-validator gebruikt.

Op basis van deze tests heb ik verschillende verbeteringen
doorgevoerd, zoals duidelijkere alt-teksten, zichtbare
focusranden en een betere semantische HTML-structuur.

Ook heb ik ervoor gekozen om geselecteerde filters niet alleen
met kleur aan te geven, maar ook met dikgedrukte tekst en een
checkbox of vinkje.

[Mijn toegankelijkheidsonderzoek](https://github.com/SophieeDiepenmaat/fix-the-flow-interactive-website/issues/1)

## Verdere ontwikkeling

De focus lag deze sprint vooral op het werkend maken van het
iconenoverzicht en de bijbehorende functionaliteiten, omdat dit
ook voor de opdrachtgever belangrijke onderdelen waren.

Bij een volgende iteratie wil ik de mobiele filterweergave en
paginanummering verder uitwerken. Ook wil ik de detailpagina
verder ontwikkelen, zodat gebruikers het geselecteerde icoon
in verschillende varianten kunnen bekijken en downloaden.

## Bronnen

- [OpenGemeenten](https://www.opengemeenten.nl/)
- [Originele website Gemeenteniconen](https://www.gemeenteniconen.nl/)
- [OpenGemeenten Iconenset op GitHub](https://github.com/OpenGemeenten/Iconenset/)
- [Gezamenlijke styleguide](https://sophieediepenmaat.github.io/look-and-feel-styleguide/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Google Material Symbols](https://fonts.google.com/icons)
- [A11Y Project Checklist](https://www.a11yproject.com/checklist/)
- [W3C HTML-validator](https://validator.w3.org/)
- [FDND – Fix the Flow](https://github.com/fdnd-task/fix-the-flow-interactive-website)
- [Shotmint – Responsive mock-up](https://shotmint.creasework.com/responsive-mockup-generator)
- Feedback van de opdrachtgever, docenten en medestudenten.
- ChatGPT als ondersteuning bij het leren van JavaScript,
  het oplossen van problemen en het begrijpen van code.

## Licentie

Dit project valt onder de [MIT-licentie](./LICENSE).

De originele iconenset van OpenGemeenten valt onder de
[Creative Commons CC0 1.0-verklaring](https://creativecommons.org/publicdomain/zero/1.0/deed.nl).
