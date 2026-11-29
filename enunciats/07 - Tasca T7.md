# T7 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 07, que és també la pràctica de la sessió. La teoria és a [07 - ATD i treball autònom](../teoria/07%20-%20ATD%20i%20treball%20aut%C3%B2nom.md): els apartats i les seccions que se citen aquí són d'aquests apunts.

**Objectiu:** que l'agent implementi la funcionalitat que vas descriure com a issue a la T4, ara escrita com a tasca en Markdown, i que després **acabi l'aplicació tot sol** amb un bucle: les tasques que van quedar pendents a la T2.

**Repositori:** `lliuraments`. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 40 min a classe, en dos blocs. Primer bloc (passos 1–3, uns 50 min): una tasca en Markdown, de la issue al commit. Segon bloc (passos 4–7, uns 50 min): dues tasques més amb el bucle, i el lliurament.

> **Com fer servir els prompts.** Obre OpenCode a l'arrel del projecte: `cd lliuraments` i `opencode`. Els blocs `text` són prompts: s'enganxen a OpenCode, amb l'agent **`build`**, un cada vegada i en ordre. Els blocs `bash` van al terminal. Fes la comprovació de cada pas abans de passar al següent.

## Punt de partida

| Què has de tenir | D'on surt |
|---|---|
| L'arnès amb `orchestrator`, `programmer` i `reviewer`, i `npm test` en verd | T2 |
| `PLAN.md` a l'arrel | T1 |
| Una issue oberta al repositori, amb criteris d'acceptació | T4 |
| L'MCP de GitHub connectat (`opencode mcp list`) | Sessió 04 |

Fins ara les tasques eren a `docs/tasks.json` i les feia `/next-task`. Aquí n'hi afegim un segon format, en Markdown, que conviu amb el primer: `/next-task` i `docs/tasks.json` no es toquen.

## Pas 1 · La tasca, a partir de la issue

Una tasca en Markdown té el seu propi fitxer, amb context i límits (secció 8). `PLAN.md` en porta l'ordre i l'estat.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes servir l'MCP de GitHub per llegir la issue oberta d'aquest repositori (la de la T4). Redacta-la com una tasca a tasks/TXX-nom.md, on XX és el primer número que no faci servir docs/tasks.json, amb aquesta plantilla:
# TXX · Title
Depends on: —
## Goal
## Context
## Do not
## Acceptance criteria
## Tests
La tasca ha de tenir una sola responsabilitat i s'ha de poder validar amb npm test: la lògica va a webs/lliuraments.js com a funció pura, amb el seu test a tests/lliuraments.test.mjs.
Escriu la tasca en anglès, encara que la issue sigui en català.
Afegeix al final de PLAN.md una secció "## Tasks" amb una línia per a aquesta tasca i l'estat 1:[ready]. No toquis la resta de PLAN.md. No implementis res.
```

**Comprova-ho:** llegeix la tasca. Té una sola responsabilitat? Diu què no ha de fer (apartat *Do not*)? Es pot validar amb una prova? Corregeix-la a mà si cal: és teva.

## Pas 2 · La comanda `/next-md-task`

És l'equivalent de `/next-task`, però sobre `PLAN.md` (secció 11). La fan els mateixos tres agents de la T2.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea l'arxiu .agents/commands/next-md-task.md amb exactament aquest contingut. Si l'orchestrator no pot editar PLAN.md o fer git add i git commit, ajusta-li els permisos només per a això. No toquis .agents/commands/next-task.md.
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
```

**Comprova-ho:** la capçalera té `description` i `agent: orchestrator`, i `next-task.md` no ha canviat.

## Pas 3 · Executa-la

1. Surt d'OpenCode i torna-hi a entrar perquè carregui la comanda nova.
2. Amb OpenCode obert a l'arrel del projecte `lliuraments`, escriu `/next-md-task` i segueix `PLAN.md` mentre treballa: la tasca passa per `[in progress]`, `[in review]` i `[done]`.
3. Si la tasca falla, llegeix el motiu a la línia de sota a `PLAN.md`, corregeix la tasca o el codi i torna-la a executar: ja torna a ser `[ready]`.
4. Per veure el resultat, executa `npx serve .` en un altre terminal, des de `lliuraments`, i obre `http://localhost:3000/webs/`.
5. **Torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`) abans del pas següent: la comanda deixa la conversa amb l'agent `orchestrator`, que no pot fer `git` ni editar la resta d'arxius.

**Comprova-ho:** la tasca és `[done]` a `PLAN.md`, `npm test` passa i `git log` té un commit `TXX: …`.

## Pas 4 · Les tasques pendents de la T2

A la T2 l'aplicació va quedar a mitges: la T02 i la T03 són encara `pending` a `docs/tasks.json`. Ara les passem al format Markdown perquè les faci el bucle. Si ja les vas fer a l'ampliació de la T2, el prompt n'escriu dues de noves.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Mira docs/tasks.json.
- Si hi queden tasques amb status "pending", passa-les al format Markdown: escriu un fitxer a tasks/ per a cadascuna, amb el mateix id (T02, T03…), la mateixa plantilla que la tasca que ja hi ha i els seus criteris d'acceptació, i després treu-les de docs/tasks.json, perquè cada tasca només sigui en un lloc. No toquis les tasques "done".
- Si no en queda cap de pendent, escriu dues tasques noves, numerades a continuació: marcar visualment la pràctica amb la data límit més propera que encara no ha vençut, i mostrar un missatge clar a la pàgina quan data/lliuraments.json no es pot carregar o no té el format esperat.
Escriu les tasques en anglès.
Cada tasca ha de tenir una sola responsabilitat i una funció pura a webs/lliuraments.js amb el seu test. Afegeix-les a la secció "## Tasks" de PLAN.md amb el número de prioritat següent i l'estat [ready]; si una depèn d'una altra que no està feta, posa-li [backlog] i indica-ho a "Depèn de". No implementis res.
```

**Comprova-ho:** hi ha tres fitxers a `tasks/`, `PLAN.md` té la primera a `[done]` i les altres dues a `[ready]` (o `[backlog]`), i a `docs/tasks.json` ja no queda cap tasca `pending`.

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

Surt d'OpenCode, torna-hi a entrar i escriu `/run-tasks 2`. Mentre treballa, segueix `PLAN.md` i `git log`.

Quan acabi, **torna a l'agent `build`** amb MAJ + TAB (o `/new`): els passos 6 i 7 no els pot fer l'`orchestrator`.

**Comprova-ho:** les tres tasques són `[done]`, hi ha un commit per tasca i `npm test` passa. Obre la web: ara l'aplicació és completa, amb l'estat de cada alumne i el resum. Si el bucle s'atura abans, llegeix el motiu a `PLAN.md`.

> El límit de tasques i l'aturada en cas d'error són fonamentals: un bucle sense límits pot gastar molts tokens o fer molts canvis incorrectes.

## Pas 6 · Tanca la issue i actualitza `AGENTS.md`

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes servir l'MCP de GitHub per afegir a la issue de la T4 un comentari que enllaci el commit que la implementa, i tanca-la.
```

Cada tasca que afegeix una peça al projecte l'ha de deixar documentada, perquè `AGENTS.md` és sempre al context dels agents.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Revisa AGENTS.md comparant-lo amb l'estat actual del projecte (carpetes, arnès de .agents/, opencode.json i package.json, inclosos els arxius nous que encara no són a git) i actualitza'l perquè reflecteixi el que hem afegit en aquesta tasca. Canvia només el que ja no sigui cert o hi falti; no reescriguis la resta. Escriu-lo en anglès.
```

**Comprova-ho:** la issue surt tancada a GitHub. `AGENTS.md` anomena `/next-md-task` i `/run-tasks`, i diu que hi ha dues fonts de tasques: `docs/tasks.json` (amb `/next-task`) i la secció `## Tasks` de `PLAN.md` amb els fitxers `tasks/T*.md`.

## Pas 7 · Etiqueta i push

Les comandes ja han fet un commit per tasca. Falta desar el que queda i pujar-ho.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes un commit dels canvis que quedin, crea l'etiqueta t7 i fes push de la branca main i de les etiquetes.
```

**Lliurable:** enllaç a l'etiqueta `t7` de `lliuraments`, amb les tres tasques a `[done]` a la secció `## Tasks` de `PLAN.md`, els fitxers `tasks/T*.md`, les comandes `/next-md-task` i `/run-tasks`, un commit per tasca, la issue tancada i `AGENTS.md` actualitzat.

## Ampliació (opcional)

- **Una tasca programada.** `prompts/resum-diari.md` i `scripts/resum-diari.sh` (o `.ps1`) amb els prompts de la part C dels apunts, i executa l'script un cop perquè es generi `STATUS.md`.
- **Continuar més tard.** Demana a l'agent `DECISIONS.md` i `HANDOFF.md` (part D).
- **Més issues.** Si a la T4 en vas crear més, converteix-les en tasques i torna a executar `/run-tasks`.
