# Zdravie

Zdravie je interaktívny prototyp objednania na vyšetrenie a sledovania prípravy. Rozhranie je vytvorené v Reacte, TypeScripte, HTML a CSS. Pracuje s lokálnymi ukážkovými údajmi. Objednania a stav prípravy sa po obnovení stránky obnovia na východiskové hodnoty.

## Inštalácia a spustenie

Potrebujete Node.js 24 a pnpm 10.34.3. Príkazy spustite z koreňa repozitára.

```bash
npx --yes pnpm@10.34.3 install --frozen-lockfile
npx --yes pnpm@10.34.3 dev
```

Otvorte [localhost:8443](http://localhost:8443/). Príkaz `npm run build` vytvorí produkčnú verziu v `dist/`. Na kontrolu typov a navigácie použite `npm run typecheck` a `npm test`.

## Videoprezentácia finálneho prototypu

[Videoprezentácia na YouTube](DOPLNIT_ODKAZ_NA_VIDEO)

<!-- TODO (autor): Nahraď DOPLNIT_ODKAZ_NA_VIDEO skutočným odkazom YouTube. Rovnaký odkaz vlož do odovzdávky a over ho bez prihlásenia.
Nastav viditeľnosť na Unlisted. Video má mať najviac 3 minúty a má ukázať úspešné objednanie, obsadený termín s návratom k výberu času a rozloženie pri šírke telefónu. Použi ukážkové údaje a zábery, na ktoré máš súhlas. Ak povaha projektu bráni zverejneniu, dohodni sa vopred s cvičiacim. -->

## Scenáre na vyskúšanie

1. **Objednanie vyšetrenia.** Na úvodnej stránke vyberte „Objednať vyšetrenie“. Vyhľadajte a vyberte „USG brucha“, pokračujte na pracovisko „Bratislava · Centrum“ a vyberte **4. novembra 2026 o 11:50**. Skontrolujte údaje a potvrďte objednanie. Z potvrdenia môžete otvoriť prípravu, označiť splnený krok alebo prejsť na „Moje termíny“.
2. **Obsadený termín.** Pri novom objednaní vyberte **4. novembra 2026 o 09:30**. Po potvrdení sa zobrazí „Termín už nie je voľný“. Voľba „Vybrať iný termín“ ponechá zvolené vyšetrenie aj pracovisko. Vyberte napríklad **07:30** v ten istý deň a objednanie potvrďte.
3. **Zobrazenie na telefóne.** Zopakujte výber vyšetrenia a termínu pri šírke približne **390 px**. Karty, vyhľadávanie a ovládacie prvky sa prispôsobia úzkej obrazovke.

Dátumy sú pevnou súčasťou simulácie. Výsledok objednania nezávisí od aktuálneho kalendárneho dňa.

Oba výsledky objednania, návrat k výberu času a príprava boli overené v Chrome pri šírkach 320, 390 a 1440 px. Automatizovaná kontrola prístupnosti prešla na obrazovkách tohto procesu pri šírkach 390 a 1440 px.

## Reflexia výsledku a zmien

- **Zmeny oproti digitálnemu prototypu.** Obrazovky z exportu Figma Make sú prepojené do funkčného procesu od vyhľadania vyšetrenia po potvrdenie a prípravu. Zmena obsadeného termínu zachová výber vyšetrenia a pracoviska. Vyhľadávanie filtruje názvy aj typy vyšetrení a zobrazuje stav bez výsledkov. Rozhranie používa spoločné komponenty pre kroky, tlačidlá a prehľad údajov.
- **Pôvodné rozhodnutie, ktoré sa ukázalo ako nesprávne.** Pôvodný export zobrazoval pri vstupe do objednania vyhľadávacie pole so stále rovnakým zoznamom. Keďže pole navádzalo na zadanie názvu, výsledky teraz reagujú na text aj na filter typu.
- **Otvorený problém.** Používateľ so žiadankou musí vyhľadať vyšetrenie podľa názvu alebo typu. Prototyp žiadanku nespracúva.
- **Ďalšia iterácia.** Overil by som, či používateľ vie vybrať správne vyšetrenie podľa názvu na vzorovej žiadanke a či pri obsadenom termíne nájde a potvrdí náhradný čas na telefóne bez pomoci.

<!-- TODO (autor): Porovnaj reflexiu s pôvodným digitálnym prototypom. Príklad s vyhľadávaním vychádza z dodaného exportu. Ak pôvodný návrh alebo prvé testovanie ukázali iné chybné rozhodnutie, uveď tu konkrétne zistenie, jeho dôsledok a zmenu. -->

## Štruktúra implementácie

Vo Figma Make vznikol základ rozhrania, z ktorého bol exportovaný projekt React. Ďalšie úpravy objednania, vyhľadávania, prístupnosti a responzivity sú priamo v zdrojovom kóde. Konfigurácia exportu je v `.figma/`.

| Priečinok | Obsah |
| --- | --- |
| `src/pages/` | Obrazovky vrátane krokov objednania v `booking/` |
| `src/components/` | Zdieľané komponenty a dialógy |
| `src/hooks/`, `src/data/` | Stav rozhrania a ukážkové údaje |
| `src/styles/`, `public/` | Štýly a grafické podklady |
| `tests/` | Kontroly navigácie a dostupnosti ukážkového termínu |

## Nepovinné podklady

### Prehľad zmien oproti digitálnemu prototypu

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| :--- | :--- | :--- | :--- |
| Svetlá päta slúžila len na zobrazenie názvu a roku. | Päta má tmavé pozadie, odkazy na vyšetrenia, termíny a informácie o projekte a ovládací prvok na rozbalenie kontaktov. | Porovnanie pôvodného a upraveného rozhrania | Otvorenie a zatvorenie kontaktov bolo overené v Chrome na počítači aj pri mobilnej šírke. |
| Tlačidlá „Kontaktovať nás“ a „Na hlavnú stránku“ odvádzali pozornosť od krokov objednania. | Zo všetkých štyroch krokov boli odstránené obe tlačidlá. V spodnej časti každého kroku sú voľby na návrat a pokračovanie. | Prechod štyrmi krokmi objednania | Prechod krokmi aj návrat k výberu času boli overené v Chrome. |
| Navigačná cesta splývala s hlavičkou a návrat na úvod nebol zrejmý. | Navigačná cesta má vlastný svetlosivý pruh. Na podstránkach odkaz „Úvod“ vedie na hlavnú stránku a aktuálna stránka je označená. | Kontrola orientácie pri prechode z úvodu na podstránky | Zobrazenie navigačnej cesty a prechody medzi stránkami boli skontrolované v prehliadači. |
| Časti úvodnej stránky sa na podobných pozadiach vizuálne zlievali. | Rýchle odkazy a časť „Ako to funguje“ majú sivé pozadia. Výber vyšetrení má biele pozadie, takže sa jednotlivé časti dajú ľahšie rozoznať pri posúvaní stránky. | Vizuálne porovnanie úvodnej stránky | Rozloženie a pozadia boli skontrolované na počítači aj pri mobilnej šírke. |
| Pri vyhľadávaní pracoviska alebo lekára na počítači je samostatné tlačidlo s lupou nadbytočné. | Výsledky sa filtrujú už počas písania. Tlačidlo s lupou sa zobrazuje pri mobilnej šírke a presunie používateľa k výsledkom. | Kontrola vyhľadávania v krokoch výberu pracoviska a termínu | Okamžité filtrovanie a zobrazenie lupy podľa šírky boli overené v Chrome pri šírkach 320, 390 a 1440 px. |
| Profil zobrazoval všetky nastavenia v jednom dlhom zozname. | Profil je rozdelený na tri záložky „Údaje profilu“, „Všeobecné nastavenia“ a „Zabezpečenie“. | Kontrola rozloženia profilu | Prepínanie záložiek myšou aj klávesnicou bolo overené pri mobilnej a počítačovej šírke. |
| Pri čítaní podrobností bolo potrebné prechádzať medzi obsahom stránky a samostatnými panelmi. | Kontakty sa rozbalia nad pätou, podrobnosti termínu pod príslušnou kartou a prehľad vyšetrenia priamo na stránke prípravy. | Kontrola umiestnenia podrobností v jednotlivých scenároch | Otvorenie a zatvorenie rozbaľovacích častí bolo skontrolované v Chrome. |

<!-- Odkazy na FigJam alebo Figma Design možno doplniť v tejto sekcii. -->
