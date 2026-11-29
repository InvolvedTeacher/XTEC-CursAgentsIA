# T3 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 03, que és també la pràctica de la sessió. La teoria és a [03 - ATD i treball autònom](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md): els apartats i les seccions que se citen aquí són d'aquests apunts.

**Objectiu:** acabar l'aplicació que a la T2 va quedar a mitges, primer amb una tasca en Markdown feta amb una comanda i després amb un **bucle agèntic** que fa la resta tot sol mentre tu el supervises.

**Repositori:** `lliuraments`. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 40 min a classe, en dos blocs. Primer bloc (passos 1–3, uns 50 min): les tasques en Markdown i una tasca feta amb `/next-md-task`. Segon bloc (passos 4–7, uns 50 min): una tasca escrita per tu, el bucle i el lliurament.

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
- Si no en queda cap de pendent, escriu dues tasques noves, numerades a continuació de les de docs/tasks.json: marcar visualment la pràctica amb la data límit més propera que encara no ha vençut, i mostrar un missatge clar a la pàgina quan data/lliuraments.json no es pot carregar o no té el format esperat.
Cada fitxer de tasca ha de seguir aquesta plantilla:
# TXX · Title
Depends on: —
## Goal
## Context
## Do not
## Acceptance criteria
## Tests
Cada tasca ha de tenir una sola responsabilitat i s'ha de poder validar amb npm test: la lògica va a webs/lliuraments.js com a funció pura, amb el seu test a tests/lliuraments.test.mjs.
Afegeix al final de PLAN.md una secció "## Tasks" amb una línia per tasca, en ordre, amb el número de prioritat i l'estat: N:[ready] si es pot començar ara, o N:[backlog] si depèn d'una altra que encara no està feta (indica-ho a "Depends on"). No toquis la resta de PLAN.md.
Escriu les tasques en anglès. No implementis res.
```

**Comprova-ho:** hi ha dos fitxers a `tasks/`; `PLAN.md` acaba amb la secció `## Tasks`, amb almenys una tasca `[ready]`; i a `docs/tasks.json` ja no queda cap tasca `pending`. Llegeix les tasques: cada una té una sola responsabilitat? Diu què no ha de fer (apartat *Do not*)? Corregeix-les a mà si cal: són teves.

## Pas 2 · La comanda `/next-md-task`

És l'equivalent de `/next-task`, però sobre `PLAN.md` (secció 11). La fan els mateixos tres agents de la T2.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea l'arxiu .agents/commands/next-md-task.md amb exactament aquest contingut. Després, afegeix a les permissions de l'orchestrator només el que li cal per a aquesta comanda, una regla per a cada cosa: edit sobre PLAN.md, i shell per a "git status *", "git diff *", "git log *", "git add *" i "git commit *". No li donis cap altre permís de shell. Actualitza també el text de l'agent perquè digui que, amb aquesta comanda, edita la secció "## Tasks" de PLAN.md i fa el commit. No toquis .agents/commands/next-task.md.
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
```

**Comprova-ho:** la capçalera té `description` i `agent: orchestrator`, i `next-task.md` no ha canviat.

## Pas 3 · Executa-la

1. Surt d'OpenCode i torna-hi a entrar perquè carregui la comanda nova.
2. Amb OpenCode obert a l'arrel del projecte `lliuraments`, escriu `/next-md-task` i segueix `PLAN.md` mentre treballa: la tasca passa per `[in progress]`, `[in review]` i `[done]`.
3. Si la tasca falla, llegeix el motiu a la línia de sota a `PLAN.md`, corregeix la tasca o el codi i torna-la a executar: ja torna a ser `[ready]`.
4. Per veure el resultat, executa `npx serve .` en un altre terminal, des de `lliuraments`, i obre `http://localhost:3000/webs/`.
5. **Torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`) abans del pas següent: la comanda deixa la conversa amb l'agent `orchestrator`, que no pot fer `git` ni editar la resta d'arxius.

**Comprova-ho:** la primera tasca és `[done]` a `PLAN.md`, `npm test` passa i `git log` té un commit `TXX: …`.

## Pas 4 · Una tasca nova, descrita per tu

Ara descompon tu una funcionalitat en una tasca atòmica (seccions 1–5). Pots fer servir la d'exemple o canviar la primera línia per una idea teva: ha de ser petita i s'ha de poder comprovar amb una prova.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Escriu una tasca nova a tasks/, amb la mateixa plantilla que les altres i numerada a continuació, per a aquesta funcionalitat: mostrar, al costat de cada pràctica, quants dies falten per a la data límit ("falten N dies", "avui" o "fa N dies").
Una sola responsabilitat i una funció pura a webs/lliuraments.js amb el seu test. Afegeix-la a la secció "## Tasks" de PLAN.md amb el número de prioritat següent i l'estat [ready]; si depèn d'una tasca que no està feta, posa-li [backlog] i indica-ho a "Depends on". Escriu la tasca en anglès. No implementis res.
```

**Comprova-ho:** hi ha tres fitxers a `tasks/`, i a `PLAN.md` en queden dues per fer.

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

**Comprova-ho:** les tres tasques són `[done]`, hi ha un commit per tasca i `npm test` passa. Obre la web: ara l'aplicació és completa, amb l'estat de cada alumne, el resum i els dies que falten. Si el bucle s'atura abans, llegeix el motiu a `PLAN.md`.

Quan acabi, **torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`): els passos 6 i 7 no els pot fer l'`orchestrator`.

> El límit de tasques i l'aturada en cas d'error són fonamentals: un bucle sense límits pot gastar molts tokens o fer molts canvis incorrectes.

## Pas 6 · Actualitza `AGENTS.md`

Cada tasca que afegeix una peça al projecte l'ha de deixar documentada, perquè `AGENTS.md` és sempre al context dels agents.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Revisa AGENTS.md comparant-lo amb l'estat actual del projecte (carpetes, arnès de .agents/, opencode.json i package.json, inclosos els arxius nous que encara no són a git) i actualitza'l perquè reflecteixi el que hem afegit en aquesta tasca. Canvia només el que ja no sigui cert o hi falti; no reescriguis la resta. Escriu-lo en anglès.
```

**Comprova-ho:** `AGENTS.md` anomena `/next-md-task` i `/run-tasks`, i diu que hi ha dues fonts de tasques: `docs/tasks.json` (amb `/next-task`) i la secció `## Tasks` de `PLAN.md` amb els fitxers `tasks/T*.md`.

## Pas 7 · Etiqueta i push

Les comandes ja han fet un commit per tasca. Falta desar el que queda i pujar-ho.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes un commit dels canvis que quedin, crea l'etiqueta t3 i fes push de la branca main i de les etiquetes.
```

**Lliurable:** enllaç a l'etiqueta `t3` de `lliuraments`, amb les tres tasques a `[done]` a la secció `## Tasks` de `PLAN.md`, els fitxers `tasks/T*.md`, les comandes `/next-md-task` i `/run-tasks`, un commit per tasca i `AGENTS.md` actualitzat.

## Ampliació (opcional)

- **Una tasca programada.** `prompts/resum-diari.md` i `scripts/resum-diari.sh` (o `.ps1`) amb els prompts de la part C dels apunts, i executa l'script un cop perquè es generi `STATUS.md`.
- **Continuar més tard.** Demana a l'agent `DECISIONS.md` i `HANDOFF.md` (part D).
- **Més tasques.** Escriu-ne dues més amb idees teves i torna a executar `/run-tasks`.
