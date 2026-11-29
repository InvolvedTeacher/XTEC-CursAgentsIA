# T2 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 02, que és també la pràctica de la sessió. La teoria és a [02 - Harness Engineering](../teoria/02%20-%20Harness%20Engineering.md): els apartats i les seccions que se citen aquí són d'aquests apunts.

**Objectiu:** muntar de zero l'arnès SDD del projecte, peça a peça, i fer-li implementar i validar la primera funcionalitat.

**Repositori:** `lliuraments`, el mateix de la T1. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 55 min a classe, en dos blocs. Primer bloc (passos 1–7, uns 80 min): l'arnès, amb la validació i la documentació. Segon bloc (passos 8–10, uns 35 min): les tasques, una execució i el lliurament.

Aquest arnès és el del projecte del curs: **les tasques següents el faran créixer** (la T3, la T5 i la T8 el fan servir), de manera que ha de quedar complet.

> **L'aplicació queda a mitges, i és expressament.** En aquesta tasca es munta l'arnès i es comprova que funciona fent **una sola tasca**, la T01. En acabar, l'aplicació s'engega i mostra la taula d'alumnes i pràctiques, però encara no es pot editar: la T02 i la T03 queden pendents a `docs/tasks.json`. No és feina que t'hagis deixat: a la sessió 03 veurem els **bucles agèntics**, i a la T3 serà l'agent qui acabi l'aplicació tot sol, tasca a tasca, mentre tu el supervises.

> **Com fer servir els prompts.** Obre OpenCode a l'arrel del projecte: `cd lliuraments` i `opencode`. Els blocs `text` són prompts: s'enganxen a OpenCode, amb l'agent **`build`**, un cada vegada i en ordre. Els blocs `bash` i `powershell` van al terminal. Fes la comprovació de cada pas abans de passar al següent.

## Punt de partida

La T2 continua el que vas deixar a la T1. Comprova que a l'arrel de `lliuraments` hi ha:

| Arxiu | Per a què el fa servir la T2 |
|---|---|
| `opencode.json` | La regla que demana confirmació abans del `git push` |
| `.gitignore` | Evita pujar claus i `node_modules/` |
| `PLAN.md` | El pla del projecte: l'arnès el llegeix per saber què es construeix |
| `data/lliuraments.json` | Les dades que el servidor llegeix i desa |

Si en falta algun, acaba primer la [T1](01%20-%20Tasca%20T1.md).

## Abans de començar: Node, `package.json` i les proves

L'arnès valida cada tasca amb **proves automàtiques**. No cal saber programar-les: les escriu l'agent `programmer` i les executa l'agent `reviewer`. Tu només has d'entendre què són aquestes tres peces, perquè sortiran als prompts i als informes.

| Peça | Què és | Què en fem aquí |
|---|---|---|
| **Node.js** | Un programa que executa JavaScript fora del navegador, des del terminal | Executar les proves i el servidor de l'aplicació (`server.js`). La pàgina continua sent HTML, CSS i JavaScript de navegador |
| **`package.json`** | La fitxa d'un projecte JavaScript: nom, dependències i ordres amb nom (*scripts*) | Hi definim dues ordres, `test` i `start`. No hi ha cap dependència ni cal instal·lar res |
| **`npm test`** | L'ordre que executa l'script `test` del `package.json` | Aquí vol dir `node --test`: Node busca els arxius de proves (`tests/*.test.mjs`) i els executa |
| **`npm start`** | L'ordre que executa l'script `start` | Aquí vol dir `node server.js`: engega l'aplicació a `http://localhost:3000`. Es para amb CTRL + C |

Una **prova** és un tros de codi petit que crida una funció amb unes dades conegudes i comprova el resultat. Per exemple: «si la data de lliurament és posterior a la data límit, `isLate` ha de tornar `true`». El resultat de `npm test` és una llista de proves i un resum al final. Aquesta mostra està resumida:

```text
✔ isLate returns true when the delivery is after the due date
✔ isLate returns false when the delivery is on the due date
ℹ tests 2
ℹ pass 2
ℹ fail 0
```

Si totes passen, es diu que els tests estan **en verd**. Per això el `reviewer` no es limita a llegir el codi: executa `npm test` i només accepta la tasca si no hi ha cap `fail`.

Comprova que tens Node instal·lat (versió 24 o superior):

```bash
node --version
```

Si l'ordre no existeix, instal·la'l des de <https://nodejs.org> abans de continuar.

## Pas 1 · La carpeta de l'arnès i l'enllaç (terminal)

OpenCode busca els agents i les comandes a `.opencode/`. L'arnès viu a `.agents/` i `.opencode` n'és un enllaç.

```bash
mkdir -p .agents && ln -s .agents .opencode
```

```powershell
New-Item -ItemType Directory -Force .agents; cmd /c mklink /D .opencode .agents
```

**Comprova-ho:** `ls -l` (o `Get-Item .opencode`) mostra `.opencode -> .agents`.

## Pas 2 · Estructura

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Aquest repositori és el projecte "Lliuraments", descrit a PLAN.md, i encara no té cap arnès d'OpenCode. La carpeta .agents ja existeix i .opencode n'és un enllaç simbòlic: escriu sempre a .agents/, mai a .opencode/.
Crea aquestes carpetes buides, cadascuna amb un fitxer .gitkeep perquè git les conservi:
./.agents/agents
./.agents/commands
./.agents/skills
./docs
./webs
./tests
No creïs cap altre fitxer.
```

**Comprova-ho:** hi ha les sis carpetes i `.opencode` continua apuntant a `.agents`.

## Pas 3 · Agents

Tres rols (secció 4): un agent primari que coordina i dos subagents, cadascun amb els permisos justos.

La **capçalera** de cada agent es dona escrita, perquè els permisos són la part que no pot fallar: guanya l'última regla que coincideix, i per això primer es denega tot i després es permet només el que cal (secció 4). El **cos**, que són les instruccions del rol, l'escriu l'agent a partir de la teva descripció. Fixa't que la capçalera ja preveu el que vindrà als passos 5 i 6: les skills i `npm test`.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea tres agents per treballar amb Spec Driven Development. docs/tasks.json és un array JSON on cada tasca té id, title, status ("pending" o "done") i acceptance (una llista de criteris que es poden verificar); encara no existeix i no l'has de crear ara.
Cada fitxer té dues parts. La capçalera, que has de copiar exactament com te la dono, sense afegir-hi ni treure'n cap regla. I el cos, a sota, que has d'escriure tu en anglès a partir de la descripció.

Fitxer .agents/agents/orchestrator.md. Capçalera:
---
description: Coordinates one task at a time. Picks the first pending task, delegates it to the programmer and the reviewer, and marks it done only when every acceptance criterion passes.
mode: primary
permissions:
  - action: "*"
    resource: "*"
    effect: deny
  - action: read
    resource: "*"
    effect: allow
  - action: grep
    resource: "*"
    effect: allow
  - action: glob
    resource: "*"
    effect: allow
  - action: edit
    resource: "docs/tasks.json"
    effect: allow
  - action: subagent
    resource: "programmer"
    effect: allow
  - action: subagent
    resource: "reviewer"
    effect: allow
---
Cos: llegeix docs/tasks.json, troba la primera tasca pendent, demana al programmer que la implementi, demana al reviewer que la verifiqui i només la marca com a feta quan es compleixen tots els criteris d'acceptació. No escriu codi: l'únic fitxer que edita és docs/tasks.json.

Fitxer .agents/agents/programmer.md. Capçalera:
---
description: Implements exactly one task with small, dependency-free changes and reports the files it changed.
mode: subagent
permissions:
  - action: "*"
    resource: "*"
    effect: deny
  - action: read
    resource: "*"
    effect: allow
  - action: grep
    resource: "*"
    effect: allow
  - action: glob
    resource: "*"
    effect: allow
  - action: edit
    resource: "*"
    effect: allow
  - action: edit
    resource: "docs/tasks.json"
    effect: deny
  - action: shell
    resource: "npm test *"
    effect: allow
  - action: skill
    resource: "project-design"
    effect: allow
---
Cos: implementa només la tasca actual, amb canvis petits i sense dependències, i informa dels fitxers que ha canviat. Escriu sempre en anglès el codi, els comentaris i els noms de fitxers, funcions i variables, encara que la tasca estigui escrita en català; només el text que veu l'usuari a la web és en català.

Fitxer .agents/agents/reviewer.md. Capçalera:
---
description: Reviews the files changed by one task, checks every acceptance criterion and runs the tests. Never edits files.
mode: subagent
permissions:
  - action: "*"
    resource: "*"
    effect: deny
  - action: read
    resource: "*"
    effect: allow
  - action: grep
    resource: "*"
    effect: allow
  - action: glob
    resource: "*"
    effect: allow
  - action: shell
    resource: "npm test *"
    effect: allow
  - action: skill
    resource: "code-review"
    effect: allow
---
Cos: revisa els fitxers canviats, verifica cada criteri d'acceptació, comprova que el que ja funcionava continua funcionant i l'accessibilitat bàsica, i diu si la tasca es pot marcar com a feta. No edita cap fitxer ni executa npm start.

Encara no implementis la web. Crea només els tres agents.
```

**Comprova-ho:** hi ha els tres arxius a `.agents/agents/`; les capçaleres són les del prompt, sense cap regla de més ni de menys; l'`orchestrator` és `mode: primary` i el `reviewer` no té cap regla que li permeti `edit`. Llegeix el cos de cada agent: diu el que li has demanat?

## Pas 4 · La comanda `/next-task`

Una comanda és un prompt desat (secció 6). Aquesta posa en marxa l'equip per fer **una** tasca.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea només aquest fitxer: .agents/commands/next-task.md, amb description i agent: orchestrator a la capçalera.
Quan s'executa /next-task, l'orchestrator coordina el flux, delega la implementació al programmer i la verificació al reviewer, i és l'únic rol que pot actualitzar docs/tasks.json.
Flux:
- Llegeix docs/tasks.json i troba la primera tasca amb "status": "pending". Si no n'hi ha cap, informa'n i atura't.
- Passa al programmer només el títol i els criteris d'acceptació d'aquesta tasca.
- No et saltis tasques i no implementis més d'una tasca. Fes canvis petits.
- Passa la tasca i els fitxers canviats al reviewer, que verifica cada criteri d'acceptació.
- Si es compleixen tots els criteris, canvia només l'estat d'aquesta tasca a "done". Si no, deixa-la "pending" i informa del que falta.
- Després d'aquesta tasca, atura't sempre i escriu l'informe, encara que quedin tasques pendents: cada execució de /next-task fa una sola tasca.
Escriu en anglès el contingut dels fitxers que creïs. Els noms de fitxers, carpetes, funcions i variables, i les claus JSON, també en anglès.
Ara no implementis cap tasca del projecte.
```

**Comprova-ho:** la capçalera té `description` i `agent: orchestrator`.

## Pas 5 · Skills

Les skills donen experiència en un camp (secció 5): una per revisar i una per dissenyar. Aquí és on es decideix si el resultat semblarà un prototip o un producte acabat: l'agent no endevina el nivell de qualitat que vols, l'has d'escriure. Per això la skill de disseny no diu «fes-ho bonic», sinó regles concretes que el reviewer pot comprovar.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea dues skills, cadascuna amb name (igual que el nom de la carpeta) i description (de què tracta i quan s'ha de fer servir) a la capçalera:
- .agents/skills/code-review/SKILL.md: per revisar canvis en aquesta aplicació, feta amb HTML, CSS i JavaScript i un servidor de Node, tot sense dependències. Ha de comprovar, en aquest ordre: els criteris d'acceptació de la tasca actual; que les funcionalitats existents no s'han trencat; que la pàgina obté i desa les dades només a través de l'API del servidor i no en porta cap d'escrita al codi; que el servidor valida tot el que rep, respon amb el codi HTTP correcte i mai serveix fitxers de fora de webs/; que el text que ve de les dades s'insereix a la pàgina amb textContent i mai amb innerHTML; que la pàgina compleix les regles de la skill project-design; i que el codi és senzill i llegible, sense codi mort ni console.log. Ha d'evitar refactoritzacions grans i preferir correccions petites i concretes.
- .agents/skills/project-design/SKILL.md: per al disseny de les pàgines, que han de semblar un producte acabat i no un prototip. Ha de recollir aquestes regles, totes:
  - Estructura: HTML semàntic, amb un header amb el nom de l'aplicació en un h1, un main, una section amb el seu h2 per a cada bloc i un footer. L'element html porta lang="ca", i el head, meta charset, meta viewport i un title descriptiu.
  - Estils: tots a webs/styles.css, sense cap atribut style a l'HTML ni estils posats des de JavaScript. Els colors, els espaiats i els radis es defineixen un sol cop com a variables CSS a :root. Una sola família de lletra, la del sistema, amb una mida base de 16px o més. El contingut va centrat, amb una amplada màxima de 1280px, i cada bloc és una targeta amb fons blanc, vora suau i cantonades arrodonides sobre un fons de pàgina gris clar.
  - Taules: capçalera amb th i scope="col", el nom de cada fila en un th amb scope="row", files separades per una línia fina i espai suficient a les cel·les. En pantalles estretes la taula es desplaça horitzontalment dins del seu contenidor: la pàgina mai ha de tenir scroll horitzontal.
  - Estats: es mostren com a etiquetes (badges) amb el text i un color de fons suau: verd per a Lliurat, ambre per a Tard i gris per a Pendent. El color no pot ser mai l'única pista: el text hi és sempre.
  - Densitat: la taula principal és la peça central de la pàgina i ha de ser compacta. Cada fila té una sola línia de contingut i no passa de 56px d'alçada: dins d'una cel·la, l'estat i la data van de costat, mai l'un sota l'altre, i la data és un text petit. Les accions (Edita, Esborra) són botons petits, només de text, sense fons ni vora. A la fila d'un alumne van al costat del nom, a la mateixa línia. La capçalera d'una pràctica és estreta: la columna té una amplada màxima de 200px (max-width), el títol hi pot ocupar dues línies (white-space: normal) i, a sota, en una línia de text petit, van la data, els dies i les accions. La columna del nom de l'alumne no fa més de 280px. Així, amb tres pràctiques i les columnes de resum, tota la taula hi cap sense desplaçament horitzontal en una finestra de 1280px. La primera columna queda fixa (position: sticky) quan la taula es desplaça horitzontalment.
  - Ordre de la pàgina: primer la taula, després els gràfics i, al final, els formularis per afegir elements.
  - Controls: tot el que es pot clicar és un element button amb text visible, i tot camp de formulari té el seu label. Els botons que esborren es distingeixen dels altres. Cada acció dona resposta visible: la taula s'actualitza i, si falla, surt un missatge.
  - Gràfics: es dibuixen en un canvas amb els mateixos colors de les variables CSS, nítids en pantalles d'alta densitat, i el canvas porta role="img", un aria-label i un text alternatiu a dins amb les mateixes xifres. Un gràfic ocupa l'amplada de la seva targeta i no fa més de 320px d'alçada, i les etiquetes mai s'encavalquen: si un text no hi cap, s'escurça amb punts suspensius.
  - Accessibilitat: contrast de text AA, focus visible als elements interactius i res que depengui només del ratolí.
  - Responsive: s'ha de veure bé des de 360px d'amplada fins a l'escriptori.
  - Missatges: mentre es carreguen les dades, quan no es poden carregar o desar i quan una llista és buida, la pàgina mostra un missatge clar en català.
Després, actualitza els agents perquè sàpiguen quina skill han de carregar: el programmer, project-design quan toca HTML o CSS; el reviewer, code-review sempre. El permís per carregar-les ja és a la capçalera de cada agent: no toquis les capçaleres, canvia només el cos.
Escriu en anglès el contingut dels fitxers que creïs. Els noms de fitxers, carpetes, funcions i variables, i les claus JSON, també en anglès.
No creïs cap altra skill i no implementis cap tasca del projecte.
```

**Comprova-ho:** cada `SKILL.md` té `name` i `description`; el cos de `programmer.md` i de `reviewer.md` anomena la seva skill, i les capçaleres no han canviat.

## Pas 6 · Validació

Sense proves, el reviewer només pot *revisar* el codi: no el pot *validar* (secció 11).

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Prepara l'arnès perquè cada tasca es pugui validar, no només revisar:
- Afegeix un package.json mínim sense dependències, amb "type": "module" i dos scripts: "test": "node --test" i "start": "node server.js".
- Estructura de l'aplicació: el servidor és server.js, a l'arrel, i només fa servir mòduls de Node (node:http, node:fs, node:path…). Tota la web va a la carpeta webs/: la pàgina és webs/index.html, amb els estils a webs/styles.css, el codi del DOM a webs/main.js i la lògica a webs/lliuraments.js. Les dades són a data/lliuraments.json. No s'ha de crear cap fitxer de la web a l'arrel del repositori.
- L'aplicació s'engega amb npm start i s'obre a http://localhost:3000. El servidor serveix els fitxers de webs/ i una API JSON sota /api. La pàgina obté les dades de GET /api/data amb fetch i l'opció cache: "no-store", i tots els canvis els desa cridant l'API: mai llegeix el fitxer JSON directament ni porta cap dada escrita al codi o a l'HTML. Si PLAN.md diu una altra cosa, corregeix-ho.
- server.js exporta createServer(dataFile), que retorna el servidor sense posar-lo a escoltar; només escolta, al port de la variable d'entorn PORT o al 3000 i amb data/lliuraments.json, quan s'executa directament. Així les proves el poden engegar amb unes dades de prova.
- Regles del servidor: llegeix el fitxer de dades a cada petició i el desa a cada canvi (primer en un fitxer temporal, que després reanomena), sense guardar-ne cap còpia en memòria. Tota escriptura correcta respon amb un 200 i les dades senceres actualitzades. Una dada no vàlida o un JSON mal format rep un 400, i una ruta o un id que no existeix, un 404, sempre amb el cos { "error": "missatge" } i sense canviar res. No accepta cossos de més de 100 kB ni serveix cap fitxer de fora de webs/.
- Cada tasca que afegeix una funcionalitat l'ha de fer visible a la pàgina, no només a les proves. Després de cada canvi, la pàgina es torna a dibuixar amb les dades que respon el servidor, sense recarregar-se. Si el servidor no respon o retorna un error, mostra un missatge visible en lloc de quedar-se en blanc.
- El text que veu l'usuari a la pàgina és en català. Els estats d'un lliurament es mostren sempre amb aquestes paraules: Lliurat, Tard i Pendent.
- Les dates es mostren a la pàgina amb el format DD/MM/AAAA (per exemple, 05/03/2026), encara que al JSON siguin AAAA-MM-DD.
- El text que ve de les dades s'insereix a la pàgina amb textContent, mai amb innerHTML.
- El programmer manté la lògica de l'app com a funcions pures a webs/lliuraments.js (un mòdul ES que fan servir tant la pàgina com el servidor), separada del codi del DOM i del servidor, i en posa els tests a tests/lliuraments.test.mjs amb node:test i node:assert. Els tests de l'API van a tests/api.test.mjs: engeguen createServer al port 0 amb una còpia temporal de les dades, fan peticions amb fetch i tanquen el servidor en acabar. Cap test pot modificar data/lliuraments.json.
- El programmer i el reviewer executen npm test (ja en tenen el permís a la capçalera), i ningú executa npm start, que no acaba mai. El reviewer ha d'incloure la sortida de npm test a l'informe, i una tasca només és "done" si els tests passen.
Actualitza el cos dels agents i la skill code-review amb aquestes regles, sense tocar les capçaleres dels agents. Si PLAN.md descriu una altra estructura de fitxers per a la web, actualitza'n només aquest apartat perquè coincideixi.
Escriu en anglès el contingut dels fitxers que creïs. Els noms de fitxers, carpetes, funcions i variables, i les claus JSON, també en anglès.
Ara no implementis cap funcionalitat de l'app.
```

**Comprova-ho:** `npm test` s'executa sense errors (encara no hi ha proves); les capçaleres dels agents no han canviat.

## Pas 7 · `AGENTS.md`

`AGENTS.md` és sempre al context de tots els agents (secció 3). Documenta l'arnès que acabes de muntar.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea AGENTS.md documentant l'arnès d'OpenCode d'aquest projecte, a partir del que hi ha a .agents/, package.json i PLAN.md.
Deixa clar que el flux de tasques només s'executa quan faig servir /next-task o demano explícitament continuar el desenvolupament de tasques. Amb els prompts normals (salutacions, preguntes, depuració) cal respondre amb normalitat i no tocar docs/tasks.json.
Inclou-hi:
- docs/tasks.json és la font de veritat de les tasques, i el seu format.
- /next-task tria la primera tasca pendent, implementa només aquesta tasca, verifica els criteris d'acceptació i la marca com a feta només si tots es compleixen.
- L'orchestrator coordina, el programmer implementa i el reviewer verifica.
- Skills disponibles: project-design i code-review.
- L'estructura del projecte: el servidor a server.js, la web a webs/, les dades a data/lliuraments.json i les proves a tests/. L'aplicació s'engega amb npm start i s'obre a http://localhost:3000.
- Una secció "Validation" amb les regles de npm test.
- Una secció "Language": tot l'arnès (agents, comandes, skills i aquest AGENTS.md), el codi, els comentaris, els noms de fitxers i funcions, les claus JSON, docs/tasks.json, PLAN.md, les tasques i els missatges de commit s'escriuen sempre en anglès, encara que l'usuari escrigui en català. Només són en català el text que veu l'usuari a la web i el README.md. Les respostes a l'usuari es fan en la seva llengua.
Escriu AGENTS.md en anglès.
Ara no implementis l'aplicació.
```

**Comprova-ho:** `AGENTS.md` és a l'arrel, anomena els tres agents, la comanda i les dues skills, i té la secció *Validation*.

## Pas 8 · Les tasques

A SDD, l'especificació l'escrius tu: és el contracte que l'arnès ha de complir. Per això les tres tasques es donen escrites, amb els criteris d'acceptació exactes. Fixa't que cada tasca té quatre criteris: què ha de fer el servidor, quina funció pura hi ha al darrere, **què s'ha de veure i poder fer a la pàgina** i quines proves ho demostren.

| Tasca | Què fa | Què es veu a la pàgina |
|---|---|---|
| T01 | El servidor serveix la web i les dades | La taula: una fila per alumne, una columna per pràctica i l'estat a cada cel·la |
| T02 | El servidor desa i treu lliuraments | Un clic a una cel·la pendent demana la data i registra el lliurament. Un cop lliurada queda bloquejada: només es pot desfer amb confirmació |
| T03 | El servidor afegeix, canvia i esborra alumnes | Un formulari per afegir alumnes i, a cada fila, els botons Edita i Esborra |

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea docs/tasks.json amb exactament aquest contingut, sense afegir-hi ni treure'n res. No implementis l'app.
[
  {
    "id": "T01",
    "title": "Serve the app and show the delivery table",
    "status": "pending",
    "acceptance": [
      "server.js exports createServer(dataFile), which returns a node:http server: GET /api/data responds with the JSON content of dataFile, any other GET serves the matching file from webs/ (/ serves webs/index.html), and a path outside webs/ or a file that does not exist gets a 404",
      "webs/lliuraments.js exports the pure functions sortByDueDate(practices) and sortByName(students), which return a new sorted array without modifying the original, isLate(date, dueDate), which is true only when date is after dueDate, and deliveryStatus(studentId, practiceId, practices, deliveries), which returns \"delivered\", \"late\" or \"pending\"",
      "webs/index.html shows one table with one row per student, sorted by name, and one column per practice, sorted by due date, with the title and the due date as DD/MM/YYYY in the column header; every cell shows the status as visible text: Lliurat (delivered on or before the due date), Tard (delivered after the due date) or Pendent (no delivery)",
      "npm test passes and includes tests for the four functions and an API test for GET /api/data"
    ]
  },
  {
    "id": "T02",
    "title": "Mark and unmark deliveries from the table",
    "status": "pending",
    "acceptance": [
      "The server accepts PUT /api/deliveries/:studentId/:practiceId with the body { \"date\": \"YYYY-MM-DD\" }, which creates or replaces that delivery, and DELETE /api/deliveries/:studentId/:practiceId, which removes it; an invalid date gets a 400 and a student or practice that does not exist gets a 404",
      "webs/lliuraments.js exports the pure function isValidDate(text), which is true only for a real calendar date written as YYYY-MM-DD",
      "In webs/index.html the status of a Pendent cell is a button: clicking it shows, inside the cell, an input of type date with today's date and the buttons Desa and Cancel·la, and Desa registers the delivery with that date. A cell with a delivery (Lliurat or Tard) is locked: it shows the status and the delivery date as text, DD/MM/YYYY, and neither can be edited; its only action is a small button Desfés, which asks for confirmation with window.confirm before removing the delivery. The table shows the new status without reloading the page, and the change is still there after reloading",
      "npm test passes and includes a test for isValidDate and API tests for PUT and DELETE, including an invalid date"
    ]
  },
  {
    "id": "T03",
    "title": "Manage the list of students",
    "status": "pending",
    "acceptance": [
      "The server accepts POST /api/students with the body { \"name\": \"...\", \"group\": \"...\" }, where the new id is the highest id plus one, PUT /api/students/:id with the same body, and DELETE /api/students/:id, which also removes the deliveries of that student; an empty name gets a 400 and an id that does not exist gets a 404",
      "webs/lliuraments.js exports the pure function isValidName(text), which is true only when the text is not empty after trimming",
      "webs/index.html has a form with a text field for the name, a text field for the group and a button Afegeix alumne. Every row has a button Edita, which turns the name into a text field with the buttons Desa and Cancel·la, and a button Esborra, which asks for confirmation with window.confirm before deleting. An empty name shows a visible error message in Catalan and saves nothing",
      "npm test passes and includes a test for isValidName and API tests for POST, PUT and DELETE, including an empty name"
    ]
  }
]
```

**Comprova-ho:** `docs/tasks.json` té T01, T02 i T03 amb `"status": "pending"`, cadascuna amb els seus quatre criteris.

## Pas 9 · Executa una tasca

1. Surt d'OpenCode i torna-hi a entrar perquè carregui l'arnès. Amb MAJ + TAB ha d'aparèixer l'agent `orchestrator`, i escrivint `/` hi ha d'haver `/next-task`.
2. Amb OpenCode obert a l'arrel del projecte `lliuraments`, escriu `/next-task` **una vegada**: l'orchestrator ha de triar la T01 i delegar-la al programmer i al reviewer.
3. Comprova `docs/tasks.json`: la T01 ha passat a `done` i la T02 i la T03 continuen `pending`? Hi ha `server.js` i la pàgina `webs/index.html`? L'informe del reviewer inclou la sortida de `npm test`? Si la tasca queda `pending`, llegeix l'informe i decideix si cal corregir la tasca o l'arnès.
4. Per veure l'aplicació, executa `npm start` en un altre terminal, des de `lliuraments`, i obre `http://localhost:3000`. Deixa aquest terminal obert mentre la fas servir; es para amb CTRL + C.
5. **Què has de veure a la web:** una taula amb una fila per alumne, ordenades per nom, i una columna per pràctica, ordenades per data límit, amb el títol i la data a la capçalera. A cada cel·la hi ha l'estat: Lliurat, Tard o Pendent. Encara no es pot clicar res: això són la T02 i la T03. Canvia una data de lliurament a `data/lliuraments.json`, recarrega la pàgina i comprova que l'estat d'aquella cel·la canvia: el servidor llegeix les dades a cada petició, no les porta escrites.
6. **Torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`) abans de continuar: la comanda deixa la conversa amb l'agent `orchestrator`, que no pot fer `git` ni editar la resta d'arxius.

## Pas 10 · Commit, etiqueta i push

Comprova que l'agent actiu és `build`, no `orchestrator`.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes un commit de tots els canvis, crea l'etiqueta t2 i fes push de la branca main i de les etiquetes.
```

**Lliurable:** enllaç a l'etiqueta `t2` de `lliuraments`, amb l'arnès a `.agents/`, `AGENTS.md`, `docs/tasks.json` amb la T01 `done` i `npm test` en verd.

**Ampliació (opcional):** executa `/next-task` dues vegades més per fer la T02 i la T03 a mà. Si no ho fas, no passa res: les acabarà el bucle de la T3.
