# T3 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 03, que és també la pràctica de la sessió. La teoria és a [03 - ATD i treball autònom](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md): els apartats i les seccions que se citen aquí són d'aquests apunts.

**Objectiu:** acabar l'aplicació que a la T2 va quedar a mitges, primer amb una tasca en Markdown feta amb una comanda i després amb un **bucle agèntic** que fa la resta tot sol mentre tu el supervises.

**Repositori:** `lliuraments`. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 40 min a classe, en dos blocs. Primer bloc (passos 1–3, uns 50 min): les tasques en Markdown i una tasca feta amb `/next-md-task`. Segon bloc (passos 4–7, uns 50 min): tres tasques descrites per tu, el bucle i el lliurament.

> **Com fer servir els prompts.** Obre OpenCode a l'arrel del projecte: `cd lliuraments` i `opencode`. Els blocs `text` són prompts: s'enganxen a OpenCode, amb l'agent **`build`**, un cada vegada i en ordre. Els blocs `bash` van al terminal. Fes la comprovació de cada pas abans de passar al següent.

## Punt de partida

| Què has de tenir | D'on surt |
|---|---|
| L'arnès amb `orchestrator`, `programmer` i `reviewer`, i `npm test` en verd | T2 |
| `docs/tasks.json` amb la T01 `done` i la T02 i la T03 `pending` | T2 |
| `PLAN.md` a l'arrel | T1 |

Fins ara les tasques eren a `docs/tasks.json` i les feia `/next-task`, una cada vegada que tu ho demanaves. Aquí passen a un segon format, en Markdown, on cada tasca té el seu fitxer amb context i límits (secció 8), i una comanda nova les pot fer en bucle. `/next-task` no es toca: els dos formats conviuen.

## Pas 1 · Les tasques pendents, en Markdown

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Mira docs/tasks.json.
- Si hi queden tasques amb status "pending", passa-les al format Markdown: escriu un fitxer a tasks/TXX-name.md per a cadascuna, amb el mateix id (T02, T03…) i els seus criteris d'acceptació, i després treu-les de docs/tasks.json, perquè cada tasca només sigui en un lloc. No toquis les tasques "done".
- Si no en queda cap de pendent, escriu dues tasques noves, numerades a continuació de les de docs/tasks.json: ordenar la taula per nom o per nombre de pràctiques pendents clicant la capçalera, i un botó que descarrega la taula en un fitxer CSV. Cadascuna amb una funció pura a webs/lliuraments.js, el seu test, i un criteri que digui què s'ha de veure a webs/index.html.
Cada fitxer de tasca ha de seguir aquesta plantilla:
# TXX · Title
Depends on: —
## Goal
## Context
## Do not
## Acceptance criteria
## Tests
Copia als criteris d'acceptació de cada fitxer, sense canviar-los, els criteris que la tasca té a docs/tasks.json: inclouen el que fa el servidor, la funció pura de webs/lliuraments.js, el que s'ha de veure a webs/index.html i els tests. A l'apartat "Do not" posa-hi només límits d'abast (fitxers que no s'han de tocar, dependències, feina que és d'una altra tasca): no hi afegeixis requisits nous ni res que contradigui un criteri d'acceptació.
Afegeix al final de PLAN.md una secció "## Tasks" amb una línia per tasca, en ordre, amb el número de prioritat i l'estat: N:[ready] si es pot començar ara, o N:[backlog] si depèn d'una altra que encara no està feta (indica-ho a "Depends on"). No toquis la resta de PLAN.md.
Escriu les tasques en anglès. No implementis res.
```

**Comprova-ho:** hi ha dos fitxers a `tasks/`; `PLAN.md` acaba amb la secció `## Tasks`, amb almenys una tasca `[ready]`; i a `docs/tasks.json` ja no queda cap tasca `pending`. Llegeix les tasques: cada una té una sola responsabilitat? Diu què no ha de fer (apartat *Do not*)? Corregeix-les a mà si cal: són teves.

## Pas 2 · La comanda `/next-md-task`

És l'equivalent de `/next-task`, però sobre `PLAN.md` (secció 11). La fan els mateixos tres agents de la T2.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea l'arxiu .agents/commands/next-md-task.md amb exactament aquest contingut:
---
description: Implement and validate the highest-priority [ready] task in PLAN.md. One task only.
agent: orchestrator
---
# /next-md-task — one Markdown task

Use the agents defined in .agents/agents/: orchestrator, programmer and reviewer.
1. Read the "## Tasks" section of PLAN.md. If a task is N:[in progress] or N:[in review] from an interrupted run, set it back to N:[ready]. Pick the N:[ready] task with the lowest N. If there is none, report it and stop.
2. Change its status to N:[in progress] in PLAN.md and read only its file in tasks/.
3. Delegate the implementation to the programmer. Respect the "Do not" section of the task.
4. Change the status to N:[in review] and delegate the validation to the reviewer: npm test (all tests, not only the new ones) and every acceptance criterion.
5. If the validation passes, set the status to N:[done], move to N:[ready] every N:[backlog] task whose dependencies are now all done, and make one commit "TXX: <title>".
6. If the validation fails, set the status back to N:[ready], write the reason on the line below the task in PLAN.md, do not commit, and stop.
Only the orchestrator edits PLAN.md, and only its "## Tasks" section. Never work on more than one task.
The orchestrator makes the commit itself. Its only shell commands are git status, git diff, git log, git add and git commit: run them one at a time, never chained with && or ;.

Després, a .agents/agents/orchestrator.md:
- Afegeix al final de les permissions exactament aquestes regles, sense tocar les que ja hi ha ni afegir-ne cap altra:
  - action: edit
    resource: "PLAN.md"
    effect: allow
  - action: shell
    resource: "git status *"
    effect: allow
  - action: shell
    resource: "git diff *"
    effect: allow
  - action: shell
    resource: "git log *"
    effect: allow
  - action: shell
    resource: "git add *"
    effect: allow
  - action: shell
    resource: "git commit *"
    effect: allow
- Actualitza el cos perquè digui que, amb aquesta comanda, edita la secció "## Tasks" de PLAN.md i fa el commit.
No toquis .agents/commands/next-task.md.
```

**Comprova-ho:** la capçalera té `description` i `agent: orchestrator`, i `next-task.md` no ha canviat.

## Pas 3 · Executa-la

1. Surt d'OpenCode i torna-hi a entrar perquè carregui la comanda nova.
2. Amb OpenCode obert a l'arrel del projecte `lliuraments`, escriu `/next-md-task` i segueix `PLAN.md` mentre treballa: la tasca passa per `[in progress]`, `[in review]` i `[done]`.
3. Si la tasca falla, llegeix el motiu a la línia de sota a `PLAN.md`, corregeix la tasca o el codi i torna-la a executar: ja torna a ser `[ready]`.
4. Per veure el resultat, executa `npm start` en un altre terminal, des de `lliuraments`, i obre `http://localhost:3000`: ara un clic a una cel·la pendent demana la data i registra el lliurament, i la cel·la queda bloquejada. Si el servidor ja estava engegat, para'l amb CTRL + C i torna'l a engegar perquè carregui el codi nou.
5. **Torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`) abans del pas següent: la comanda deixa la conversa amb l'agent `orchestrator`, que no pot fer `git` ni editar la resta d'arxius.

**Comprova-ho:** la primera tasca és `[done]` a `PLAN.md`, `npm test` passa i `git log` té un commit `TXX: …`.

## Pas 4 · Tres tasques noves, descrites per tu

Ara descompon tu el que falta en tasques atòmiques (seccions 1–5). A l'aplicació li falten tres coses: el resum amb els percentatges, poder gestionar les pràctiques i el gràfic. Cada una és una tasca: petita, amb una sola responsabilitat i amb criteris que es poden comprovar.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Escriu tres tasques noves a tasks/, amb la mateixa plantilla que les altres i numerades a continuació. Els criteris d'acceptació, en anglès i amb aquest contingut:

Primera tasca: resum, percentatges i dies que falten.
- webs/lliuraments.js exporta tres funcions pures: summary(student, practices, deliveries), que retorna quantes pràctiques té l'alumne lliurades a temps, lliurades tard i pendents; daysUntil(dueDate, today), que retorna el nombre de dies entre today i dueDate (0 si és avui, negatiu si ja ha passat), comptant per dates i no per hores; i deliveryStats(practices, students, deliveries), que retorna, per a cada pràctica i en ordre de data límit, title, delivered, late, pending i percent, on percent és el percentatge arrodonit d'alumnes que l'han lliurada, a temps o tard, i és 0 si no hi ha alumnes.
- A webs/index.html, la taula té tres columnes finals amb les capçaleres Lliurades, Tard i Pendents i els números de cada alumne; la capçalera de cada pràctica mostra també "Falten N dies" si la data és futura, "Avui" si és avui i "Fa N dies" si ja ha passat; i la taula acaba amb una fila, dins d'un tfoot, amb la capçalera "% lliurat" i el percentatge de cada pràctica, escrit com 80%. Tot s'actualitza després de cada canvi, sense recarregar la pàgina.
- npm test passa i inclou tests de les tres funcions; el de daysUntil, amb una data futura, la d'avui i una de passada.

Segona tasca: gestionar les pràctiques.
- El servidor accepta POST /api/practices amb el cos { "title": "...", "dueDate": "YYYY-MM-DD" }, on el nou id és l'id més alt més un, PUT /api/practices/:id amb el mateix cos, i DELETE /api/practices/:id, que també treu els lliuraments d'aquella pràctica; un títol buit o una data no vàlida reben un 400 i un id que no existeix, un 404.
- webs/index.html té un formulari amb un camp de text per al títol, un camp de tipus date per a la data límit i un botó "Afegeix pràctica". La capçalera de cada pràctica té un botó "Edita", que converteix el títol i la data en camps editables amb els botons "Desa" i "Cancel·la", i un botó "Esborra", que demana confirmació amb window.confirm abans d'esborrar. Un títol buit o una data no vàlida mostren un missatge d'error visible en català i no desen res.
- npm test passa i inclou tests de l'API per a POST, PUT i DELETE, amb un títol buit i una data no vàlida.

Tercera tasca: gràfic de lliurament. Depèn de la primera.
- webs/lliuraments.js exporta la funció pura chartBars(stats, width, height), que rep el resultat de deliveryStats i la mida del gràfic i retorna, per a cada pràctica, els rectangles que s'han de dibuixar (x, y, width, height) per al tram lliurat a temps i per al tram lliurat tard, sense sortir mai de la mida donada.
- webs/index.html té, sota la taula, una secció amb un h2 i un canvas que dibuixa una barra per pràctica, en ordre de data límit: l'alçada total és el percentatge de lliurament, amb el tram lliurat a temps en verd i el tram lliurat tard en ambre, i el títol de la pràctica i el percentatge escrits al gràfic. El gràfic no fa més de 320px d'alçada, i un títol que no hi cap sota la seva barra s'escurça amb punts suspensius perquè no s'encavalqui amb el del costat. Al fons hi ha línies de referència horitzontals al 0, 25, 50, 75 i 100 %, amb la seva etiqueta a l'esquerra, i una llegenda amb els dos colors. Els colors es llegeixen de les variables CSS. El gràfic es torna a dibuixar després de cada canvi de les dades i quan canvia la mida de la finestra, i es veu nítid en pantalles d'alta densitat (devicePixelRatio). El canvas porta role="img", un aria-label i, a dins, un text alternatiu amb el títol i el percentatge de cada pràctica, que també s'actualitza. Sense cap llibreria.
- npm test passa i inclou un test de chartBars.

A l'apartat "Do not" posa-hi només límits d'abast (fitxers que no s'han de tocar, dependències, feina que és d'una altra tasca): no hi afegeixis requisits nous ni res que contradigui un criteri d'acceptació.
Afegeix-les a la secció "## Tasks" de PLAN.md amb els números de prioritat següents i l'estat [ready]; la que depèn d'una tasca que no està feta, amb [backlog] i la dependència indicada a "Depends on". Escriu les tasques en anglès. No implementis res.
```

**Comprova-ho:** hi ha cinc fitxers a `tasks/`, i a `PLAN.md` en queden quatre per fer: la gestió d'alumnes, que ve de la T2, i les tres noves. Llegeix les tres tasques noves: si vols canviar algun detall de com ha de ser l'aplicació, aquest és el moment.

## Pas 5 · El bucle `/run-tasks`

Un bucle repeteix la comanda d'una tasca fins que no en queden, una falla o s'arriba al límit (seccions 9–11).

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea l'arxiu .agents/commands/run-tasks.md amb exactament aquest contingut:
---
description: Run the /next-md-task workflow in a loop until no [ready] task is left, a task fails or the limit is reached.
agent: orchestrator
---
# /run-tasks — task loop

Read .agents/commands/next-md-task.md and follow its steps once per cycle. Do not change or duplicate its rules.
- Process only one task per cycle. Never work on more than one task at a time.
- Re-read PLAN.md before and after every cycle.
- Stop when there are no [ready] tasks, as soon as a cycle fails, or after $ARGUMENTS completed tasks (10 if no number is given).
- At the end, print a summary: tasks done in this run, the task that failed (if any) and what is left.
```

Surt d'OpenCode, torna-hi a entrar i escriu `/run-tasks 4`. Mentre treballa, segueix `PLAN.md` i `git log`: són quatre tasques seguides sense que hagis d'intervenir, i pot trigar una bona estona.

**Comprova-ho:** totes les tasques són `[done]`, hi ha un commit per tasca i `npm test` passa. Si el bucle s'atura abans, llegeix el motiu a `PLAN.md`, corregeix-lo i torna a executar `/run-tasks`.

**Què has de veure a la web**, engegada amb `npm start` i oberta a `http://localhost:3000`:

| Part de la pàgina | Què hi ha |
|---|---|
| Taula | Una fila per alumne i una columna per pràctica, amb l'estat a cada cel·la: Lliurat, Tard o Pendent |
| Capçalera de cada pràctica | El títol, la data límit, «Falten N dies», «Avui» o «Fa N dies», i els botons Edita i Esborra |
| Columnes finals | Lliurades, Tard i Pendents de cada alumne |
| Última fila | El percentatge de lliurament de cada pràctica |
| Formularis | Un per afegir alumnes i un per afegir pràctiques |
| Gràfic | Sota la taula, una barra per pràctica amb el percentatge de lliurament |

Fes-la servir com la faria servir un docent: afegeix un alumne, marca-li un lliurament amb una data posterior a la data límit i mira que surt com a Tard; comprova que ja no es pot canviar, desfés-lo amb el botó Desfés i torna'l a marcar amb una data dins del termini; afegeix una pràctica nova i comprova que surt una columna i una barra més. Cada canvi ha de moure els números del resum i el gràfic. Després recarrega la pàgina: tot ha de continuar igual, perquè el servidor ho ha desat a `data/lliuraments.json`.

Quan acabi, **torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`): els passos 6 i 7 no els pot fer l'`orchestrator`.

> El límit de tasques i l'aturada en cas d'error són fonamentals: un bucle sense límits pot gastar molts tokens o fer molts canvis incorrectes.

## Pas 6 · Actualitza `AGENTS.md` i escriu el `README.md`

Cada tasca que afegeix una peça al projecte l'ha de deixar documentada, perquè `AGENTS.md` és sempre al context dels agents.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Revisa AGENTS.md comparant-lo amb l'estat actual del projecte (carpetes, arnès de .agents/, opencode.json i package.json, inclosos els arxius nous que encara no són a git) i actualitza'l perquè reflecteixi el que hem afegit en aquesta tasca. Canvia només el que ja no sigui cert o hi falti; no reescriguis la resta. Escriu-lo en anglès.
```

**Comprova-ho:** `AGENTS.md` anomena `/next-md-task` i `/run-tasks`, i diu que hi ha dues fonts de tasques: `docs/tasks.json` (amb `/next-task`) i la secció `## Tasks` de `PLAN.md` amb els fitxers `tasks/T*.md`.

Ara que l'aplicació és completa, li falta el que té qualsevol projecte que es publica: un `README.md`. `AGENTS.md` és per als agents; el `README.md` és per a les persones.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea README.md a l'arrel, en català, per a una persona que arriba al repositori per primera vegada. Ha de tenir: què és Lliuraments i què s'hi pot fer; els requisits (Node.js); com engegar l'aplicació (npm start i obrir http://localhost:3000); com executar les proves (npm test); l'estructura de carpetes; on es desen les dades (data/lliuraments.json i el seu format, amb un exemple curt) i les rutes de l'API; un avís que és una eina per a un sol usuari, sense login, pensada per executar-se a l'ordinador del docent i no per publicar-la a internet amb dades reals d'alumnes; i una nota que diu que el projecte es desenvolupa amb agents i que les regles són a AGENTS.md. Descriu només el que existeix al projecte: comprova-ho abans d'escriure. No modifiquis cap altre fitxer.
```

**Comprova-ho:** segueix el `README.md` com si no coneguessis el projecte. Les ordres funcionen tal com hi són escrites?

## Pas 7 · Etiqueta i push

Les comandes ja han fet un commit per tasca. Falta desar el que queda i pujar-ho.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes un commit dels canvis que quedin, crea l'etiqueta t3 i fes push de la branca main i de les etiquetes.
```

**Lliurable:** enllaç a l'etiqueta `t3` de `lliuraments`, amb totes les tasques a `[done]` a la secció `## Tasks` de `PLAN.md`, els fitxers `tasks/T*.md`, les comandes `/next-md-task` i `/run-tasks`, un commit per tasca, `AGENTS.md` actualitzat i el `README.md`.

## Ampliació (opcional)

- **Una tasca programada.** `prompts/resum-diari.md` i `scripts/resum-diari.sh` (o `.ps1`) amb els prompts de la part C dels apunts, i executa l'script un cop perquè es generi `STATUS.md`.
- **Continuar més tard.** Demana a l'agent `DECISIONS.md` i `HANDOFF.md` (part D).
- **Més tasques.** Escriu-ne dues més amb idees teves i torna a executar `/run-tasks`.
