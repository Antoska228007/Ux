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

<!-- Ak chceš priložiť Figma Design, FigJam alebo porovnanie používateľských testov, pridaj samostatnú sekciu „Nepovinné podklady“ na koniec README.md. -->
