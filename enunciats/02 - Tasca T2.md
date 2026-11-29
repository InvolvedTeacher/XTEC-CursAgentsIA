# T2 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 02, que és també la pràctica de la sessió. La teoria és a [02 - Harness Engineering](../teoria/02%20-%20Harness%20Engineering.md): els apartats i les seccions que se citen aquí són d'aquests apunts.

**Objectiu:** muntar de zero l'arnès SDD del projecte, peça a peça, i fer-li implementar i validar la primera funcionalitat.

**Repositori:** `lliuraments`, el mateix de la T1. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 55 min a classe, en dos blocs. Primer bloc (passos 1–7, uns 80 min): l'arnès, amb la validació i la documentació. Segon bloc (passos 8–10, uns 35 min): les tasques, una execució i el lliurament.

Aquest arnès és el del projecte del curs: **les tasques següents el faran créixer** (la T3, la T5 i la T8 el fan servir), de manera que ha de quedar complet.

> **L'aplicació queda a mitges, i és expressament.** En aquesta tasca es munta l'arnès i es comprova que funciona fent **una sola tasca**, la T01. En acabar, la web només mostra la llista de pràctiques, i la T02 i la T03 queden pendents a `docs/tasks.json`. No és feina que t'hagis deixat: a la sessió 03 veurem els **bucles agèntics**, i a la T3 serà l'agent qui acabi l'aplicació tot sol, tasca a tasca, mentre tu el supervises.

> **Com fer servir els prompts.** Obre OpenCode a l'arrel del projecte: `cd lliuraments` i `opencode`. Els blocs `text` són prompts: s'enganxen a OpenCode, amb l'agent **`build`**, un cada vegada i en ordre. Els blocs `bash` i `powershell` van al terminal. Fes la comprovació de cada pas abans de passar al següent.

## Punt de partida

La T2 continua el que vas deixar a la T1. Comprova que a l'arrel de `lliuraments` hi ha:

| Arxiu | Per a què el fa servir la T2 |
|---|---|
| `opencode.json` | La regla que demana confirmació abans del `git push` |
| `.gitignore` | Evita pujar claus i `node_modules/` |
| `PLAN.md` | El pla del projecte: l'arnès el llegeix per saber què es construeix |
| `data/lliuraments.json` | Les dades que llegeix la web i que fan servir les proves |

Si en falta algun, acaba primer la [T1](01%20-%20Tasca%20T1.md).

## Abans de començar: Node, `package.json` i les proves

L'arnès valida cada tasca amb **proves automàtiques**. No cal saber programar-les: les escriu l'agent `programmer` i les executa l'agent `reviewer`. Tu només has d'entendre què són aquestes tres peces, perquè sortiran als prompts i als informes.

| Peça | Què és | Què en fem aquí |
|---|---|---|
| **Node.js** | Un programa que executa JavaScript fora del navegador, des del terminal | Executar les proves. La web continua sent HTML, CSS i JavaScript de navegador |
| **`package.json`** | La fitxa d'un projecte JavaScript: nom, dependències i ordres amb nom (*scripts*) | Només hi definim una ordre, `test`. No hi ha cap dependència ni cal instal·lar res |
| **`npm test`** | L'ordre que executa l'script `test` del `package.json` | Aquí vol dir `node --test`: Node busca els arxius de proves (`tests/*.test.mjs`) i els executa |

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
Cos: revisa els fitxers canviats, verifica cada criteri d'acceptació, comprova que el que ja funcionava continua funcionant i l'accessibilitat bàsica, i diu si la tasca es pot marcar com a feta. No edita cap fitxer ni engega cap servidor.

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
Escriu en anglès el contingut dels fitxers que creïs. Els noms de fitxers, carpetes, funcions i variables, i les claus JSON, també en anglès.
Ara no implementis cap tasca del projecte.
```

**Comprova-ho:** la capçalera té `description` i `agent: orchestrator`.

## Pas 5 · Skills

Les skills donen experiència en un camp (secció 5): una per revisar i una per dissenyar. Aquí és on es decideix si el resultat semblarà un prototip o un producte acabat: l'agent no endevina el nivell de qualitat que vols, l'has d'escriure. Per això la skill de disseny no diu «fes-ho bonic», sinó regles concretes que el reviewer pot comprovar.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea dues skills, cadascuna amb name (igual que el nom de la carpeta) i description (de què tracta i quan s'ha de fer servir) a la capçalera:
- .agents/skills/code-review/SKILL.md: per revisar canvis en aquesta web estàtica, feta amb HTML, CSS i JavaScript sense dependències. Ha de comprovar, en aquest ordre: els criteris d'acceptació de la tasca actual; que les funcionalitats existents no s'han trencat; que les dades es llegeixen de data/lliuraments.json i no s'escriuen dins del codi; que el text que ve de les dades s'insereix a la pàgina amb textContent i mai amb innerHTML; que la pàgina compleix les regles de la skill project-design; i que el codi és senzill i llegible, sense codi mort ni console.log. Ha d'evitar refactoritzacions grans i preferir correccions petites i concretes.
- .agents/skills/project-design/SKILL.md: per al disseny de les pàgines, que han de semblar un producte acabat i no un prototip. Ha de recollir aquestes regles, totes:
  - Estructura: HTML semàntic, amb un header amb el nom de l'aplicació en un h1, un main, una section amb el seu h2 per a cada bloc i un footer. L'element html porta lang="ca", i el head, meta charset, meta viewport i un title descriptiu.
  - Estils: tots a webs/styles.css, sense cap atribut style a l'HTML ni estils posats des de JavaScript. Els colors, els espaiats i els radis es defineixen un sol cop com a variables CSS a :root. Una sola família de lletra, la del sistema, amb una mida base de 16px o més. El contingut va centrat, amb una amplada màxima d'uns 960px, i cada bloc és una targeta amb fons blanc, vora suau i cantonades arrodonides sobre un fons de pàgina gris clar.
  - Taules: capçalera amb th i scope="col", files separades per una línia fina i espai suficient a les cel·les. En pantalles estretes la taula es desplaça horitzontalment dins del seu contenidor: la pàgina mai ha de tenir scroll horitzontal.
  - Estats: es mostren com a etiquetes (badges) amb el text i un color de fons suau: verd per a Lliurat, ambre per a Tard i gris per a Pendent. El color no pot ser mai l'única pista: el text hi és sempre.
  - Accessibilitat: contrast de text AA, focus visible als elements interactius i res que depengui només del ratolí.
  - Responsive: s'ha de veure bé des de 360px d'amplada fins a l'escriptori.
  - Missatges: mentre es carreguen les dades, quan no es poden carregar i quan una llista és buida, la pàgina mostra un missatge clar en català.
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
- Afegeix un package.json mínim sense dependències, amb "type": "module" i l'script "test": "node --test".
- Tota la web va a la carpeta webs/ (HTML, CSS i JavaScript): no s'ha de crear cap fitxer de la web a l'arrel del repositori. Les dades es queden a data/lliuraments.json, a l'arrel i fora de webs/.
- La web se serveix des de l'arrel del repositori (npx serve .) i s'obre a http://localhost:3000/webs/; per això llegeix les dades amb la ruta relativa ../data/lliuraments.json. Si PLAN.md diu una altra cosa sobre on són les dades o des d'on se serveix la web, corregeix-ho.
- La pàgina és webs/index.html, amb els estils a webs/styles.css i el codi del DOM a webs/main.js. Cada tasca que afegeix una funcionalitat l'ha de fer visible a la pàgina, no només a les proves.
- El text que veu l'usuari a la pàgina és en català. Els estats d'un lliurament es mostren sempre amb aquestes paraules: Lliurat, Tard i Pendent.
- Les dates es mostren a la pàgina amb el format DD/MM/AAAA (per exemple, 05/03/2026), encara que al JSON siguin AAAA-MM-DD.
- El text que ve de les dades s'insereix a la pàgina amb textContent, mai amb innerHTML.
- La pàgina llegeix les dades amb fetch cada vegada que es carrega, amb l'opció cache: "no-store" perquè un canvi al JSON es vegi en recarregar: no hi ha d'haver cap dada escrita dins del codi ni de l'HTML. Si les dades no es poden carregar, ha de mostrar un missatge d'error visible en lloc de quedar-se en blanc.
- El programmer manté la lògica de l'app com a funcions pures a webs/lliuraments.js (un mòdul ES), separada del codi del DOM, i afegeix tests a tests/lliuraments.test.mjs amb node:test i node:assert. La lògica rep les dades de data/lliuraments.json com a paràmetre, perquè els tests puguin passar-ne unes de prova.
- El programmer i el reviewer executen npm test (ja en tenen el permís a la capçalera). El reviewer n'ha d'incloure la sortida a l'informe, i una tasca només és "done" si els tests passen.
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
- L'estructura del projecte: la web a webs/, les dades a data/lliuraments.json (a l'arrel) i les proves a tests/. La web se serveix des de l'arrel del repositori amb npx serve . i s'obre a /webs/.
- Una secció "Validation" amb les regles de npm test.
- Una secció "Language": tot l'arnès (agents, comandes, skills i aquest AGENTS.md), el codi, els comentaris, els noms de fitxers i funcions, les claus JSON, docs/tasks.json, PLAN.md, les tasques i els missatges de commit s'escriuen sempre en anglès, encara que l'usuari escrigui en català. Només són en català el text que veu l'usuari a la web i el README.md. Les respostes a l'usuari es fan en la seva llengua.
Escriu AGENTS.md en anglès.
Ara no implementis l'aplicació.
```

**Comprova-ho:** `AGENTS.md` és a l'arrel, anomena els tres agents, la comanda i les dues skills, i té la secció *Validation*.

## Pas 8 · Les tasques

A SDD, l'especificació l'escrius tu: és el contracte que l'arnès ha de complir. Per això les tres tasques es donen escrites, amb els criteris d'acceptació exactes. Fixa't que cada tasca té tres criteris: què ha de fer la funció, **què s'ha de veure a la pàgina** i quina prova ho demostra.

| Tasca | Què fa | Funció amb prova |
|---|---|---|
| T01 | Llista de pràctiques ordenada per data límit | `sortByDueDate(practices)` |
| T02 | Per a cada pràctica, taula d'alumnes amb l'estat: Lliurat, Tard o Pendent | `isLate(date, dueDate)` |
| T03 | Resum per alumne: quantes en té de lliurades, tard i pendents | `summary(student, practices, deliveries)` |

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea docs/tasks.json amb exactament aquest contingut, sense afegir-hi ni treure'n res. No implementis l'app.
[
  {
    "id": "T01",
    "title": "Show the list of practices sorted by due date",
    "status": "pending",
    "acceptance": [
      "webs/lliuraments.js exports a pure function sortByDueDate(practices) that returns a new array sorted by dueDate, earliest first, without modifying the original array",
      "webs/index.html shows every practice with its title and its due date, in that order, when the repository root is served over HTTP",
      "npm test passes and includes a test for sortByDueDate"
    ]
  },
  {
    "id": "T02",
    "title": "Show, for every practice, a table of students with their delivery status",
    "status": "pending",
    "acceptance": [
      "webs/lliuraments.js exports a pure function isLate(date, dueDate) that returns true only when date is after dueDate; a delivery made on the due date is not late",
      "webs/index.html shows, under every practice, a table with one row per student and the status as visible text: Lliurat (delivered on or before the due date), Tard (delivered after the due date) or Pendent (no delivery)",
      "npm test passes and includes a test for isLate"
    ]
  },
  {
    "id": "T03",
    "title": "Show a summary per student",
    "status": "pending",
    "acceptance": [
      "webs/lliuraments.js exports a pure function summary(student, practices, deliveries) that returns how many practices the student has delivered on time, delivered late and still pending",
      "webs/index.html shows a summary table with one row per student and three numbers, in this order: Lliurades, Tard and Pendents",
      "npm test passes and includes a test for summary"
    ]
  }
]
```

**Comprova-ho:** `docs/tasks.json` té T01, T02 i T03 amb `"status": "pending"`, cadascuna amb els seus tres criteris.

## Pas 9 · Executa una tasca

1. Surt d'OpenCode i torna-hi a entrar perquè carregui l'arnès. Amb MAJ + TAB ha d'aparèixer l'agent `orchestrator`, i escrivint `/` hi ha d'haver `/next-task`.
2. Amb OpenCode obert a l'arrel del projecte `lliuraments`, escriu `/next-task` **una vegada**: l'orchestrator ha de triar la T01 i delegar-la al programmer i al reviewer.
3. Comprova `docs/tasks.json`: la T01 ha passat a `done` i la T02 i la T03 continuen `pending`? Hi ha la pàgina `webs/index.html`? L'informe del reviewer inclou la sortida de `npm test`? Si la tasca queda `pending`, llegeix l'informe i decideix si cal corregir la tasca o l'arnès.
4. Per veure la web, executa `npx serve .` en un altre terminal, des de `lliuraments`, i obre `http://localhost:3000/webs/`. La pàgina llegeix `data/lliuraments.json`, i això no funciona obrint l'HTML amb doble clic (`file://`).
5. **Què has de veure a la web:** el títol de les tres pràctiques, cadascuna amb la seva data límit, ordenades de la més propera a la més llunyana. Encara no hi ha alumnes ni estats: això són la T02 i la T03. Canvia una data a `data/lliuraments.json`, recarrega la pàgina i comprova que l'ordre canvia: la web llegeix les dades, no les porta escrites.
6. **Torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`) abans de continuar: la comanda deixa la conversa amb l'agent `orchestrator`, que no pot fer `git` ni editar la resta d'arxius.

## Pas 10 · Commit, etiqueta i push

Comprova que l'agent actiu és `build`, no `orchestrator`.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes un commit de tots els canvis, crea l'etiqueta t2 i fes push de la branca main i de les etiquetes.
```

**Lliurable:** enllaç a l'etiqueta `t2` de `lliuraments`, amb l'arnès a `.agents/`, `AGENTS.md`, `docs/tasks.json` amb la T01 `done` i `npm test` en verd.

**Ampliació (opcional):** executa `/next-task` dues vegades més per fer la T02 i la T03 a mà. Si no ho fas, no passa res: les acabarà el bucle de la T3.
