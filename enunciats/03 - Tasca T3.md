# T3 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 03, que és també la pràctica de la sessió. La teoria és a [03 - ATD i treball autònom](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md): els enllaços «veure …» d'aquest enunciat porten a l'apartat corresponent d'aquests apunts.

**Objectiu:** acabar l'aplicació que a la T2 va quedar a mitges, primer amb una tasca en Markdown feta amb una comanda i després amb un **bucle agèntic** que fa la resta tot sol mentre tu el supervises.

**Repositori:** `lliuraments`. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 40 min a classe, en dos blocs. Primer bloc (passos 1–3, uns 50 min): les tasques en Markdown i una tasca feta amb `/next-md-task`. Segon bloc (passos 4–7, uns 50 min): les tasques que falten del pla, el bucle i el lliurament.

> **Com fer servir els prompts.** Obre OpenCode a l'arrel del projecte: `cd lliuraments` i `opencode`. Els blocs `text` són prompts: s'enganxen a OpenCode, amb l'agent **`build`**, un cada vegada i en ordre. Els blocs `bash` van al terminal. Fes la comprovació de cada pas abans de passar al següent.

## Punt de partida

| Què has de tenir | D'on surt |
|---|---|
| L'arnès amb `orchestrator`, `programmer` i `reviewer`, i `npm test` en verd | T2 |
| `docs/tasks.json` amb la T01 `done` i la T02 i la T03 `pending` | T2 |
| `PLAN.md` a l'arrel | T1 |

Fins ara les tasques eren a `docs/tasks.json` i les feia `/next-task`, una cada vegada que tu ho demanaves. Aquí passen a un segon format, en Markdown, on cada tasca té el seu fitxer amb context i límits (veure [Tasques en Markdown: `PLAN.md` + `tasks/T*.md`](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md#8-tasques-en-markdown-planmd--taskstmd)), i una comanda nova les pot fer en bucle. `/next-task` no es toca: els dos formats conviuen.

## Pas 1 · Les tasques pendents, en Markdown

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Mira docs/tasks.json.
- Si hi queden tasques amb status "pending", passa-les al format Markdown: escriu un fitxer a tasks/TXX-name.md per a cadascuna, amb el mateix id (T02, T03…) i els seus criteris d'acceptació, i després treu-les de docs/tasks.json, perquè cada tasca només sigui en un lloc. No toquis les tasques "done".
- Si no en queda cap de pendent, no escriguis cap fitxer de tasca: crea només la secció de PLAN.md, sense línies.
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

És l'equivalent de `/next-task`, però sobre `PLAN.md` (veure [Peces d'un bucle](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md#11-peces-dun-bucle)). La fan els mateixos tres agents de la T2.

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
4. Per veure el resultat, executa `npm start` en un altre terminal, des de `lliuraments`, i obre `http://localhost:3000`: ha de fer el que diu el criteri de la pàgina de la tasca que s'acaba de fer. Si el servidor ja estava engegat, para'l amb CTRL + C i torna'l a engegar perquè carregui el codi nou.
5. **Torna a l'agent `build`** amb MAJ + TAB (o obre una sessió nova amb `/new`) abans del pas següent: la comanda deixa la conversa amb l'agent `orchestrator`, que no pot fer `git` ni editar la resta d'arxius.

**Comprova-ho:** la primera tasca és `[done]` a `PLAN.md`, `npm test` passa i `git log` té un commit `TXX: …`.

## Pas 4 · Les tasques que falten, a partir del pla

Ara descompon el que falta en tasques atòmiques (veure de [Per què](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md#1-per-què) a [Tasques atòmiques](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md#5-tasques-atòmiques)). Al teu `PLAN.md` hi ha sis funcionalitats i només tres tenen tasca: les altres tres encara s'han d'escriure. Cada una ha de ser petita, amb una sola responsabilitat i amb criteris que es puguin comprovar.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Llegeix la llista de funcionalitats de PLAN.md i les tasques que ja existeixen (docs/tasks.json i els fitxers de tasks/). Escriu a tasks/ una tasca nova per a cada funcionalitat que encara no té tasca, amb la mateixa plantilla que les altres i numerades a continuació.
Cada tasca té exactament quatre criteris d'acceptació, en aquest ordre:
1. Servidor: què fa l'API en aquesta tasca (mètode, ruta i cos de cada petició), i què respon amb una dada no vàlida (400) o un id que no existeix (404). Si la tasca no necessita cap ruta nova, digues-ho.
2. Lògica: la funció pura, o les funcions, que webs/lliuraments.js exporta per a aquesta tasca, amb el nom, els paràmetres i què retorna.
3. Pàgina: què es veu i què es pot fer a webs/index.html quan la tasca està acabada, amb el text exacte, en català, dels botons, les capçaleres i els missatges.
4. Proves: npm test passa, i quins tests inclou de les funcions i de l'API d'aquesta tasca.
Cada tasca fa una sola cosa. Cada criteri s'ha de poder comprovar llegint el codi o executant les proves, i no pot contradir PLAN.md, AGENTS.md ni el que ja està fet.
A l'apartat "Do not" posa-hi només límits d'abast (fitxers que no s'han de tocar, dependències, feina que és d'una altra tasca): no hi afegeixis requisits nous ni res que contradigui un criteri d'acceptació.
Afegeix-les a la secció "## Tasks" de PLAN.md amb els números de prioritat següents i l'estat [ready]; si una depèn d'una tasca que encara no està feta, amb [backlog] i la dependència indicada a "Depends on". Escriu les tasques en anglès; el text que es veurà a la pàgina, en català. No implementis res.
```

**Comprova-ho:** cada funcionalitat de `PLAN.md` té la seva tasca, i a la secció `## Tasks` hi ha una línia per cada tasca que queda per fer. Llegeix les tasques noves: si vols canviar algun detall de com ha de ser l'aplicació, aquest és el moment.

## Pas 5 · El bucle `/run-tasks`

Un bucle repeteix la comanda d'una tasca fins que no en queden, una falla o s'arriba al límit (veure de [Què és un bucle](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md#9-què-és-un-bucle) a [Peces d'un bucle](../teoria/03%20-%20ATD%20i%20treball%20aut%C3%B2nom.md#11-peces-dun-bucle)).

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

Surt d'OpenCode, torna-hi a entrar i escriu `/run-tasks 5`. Mentre treballa, segueix `PLAN.md` i `git log`: fa totes les tasques que queden, una darrere l'altra i sense que hagis d'intervenir, i pot trigar una bona estona. El 5 és el límit: posa-hi sempre un número una mica per sobre de les tasques que queden.

**Comprova-ho:** totes les tasques són `[done]`, hi ha un commit per tasca i `npm test` passa. Si el bucle s'atura abans, llegeix el motiu a `PLAN.md`, corregeix-lo i torna a executar `/run-tasks`.

**Què has de veure a la web**, engegada amb `npm start` i oberta a `http://localhost:3000`: totes les funcionalitats del teu `PLAN.md`. Repassa-les una per una, amb el criteri de la pàgina de cada tasca al davant. Com que les tasques surten del teu pla, la teva aplicació no serà igual que la dels teus companys.

Fes-la servir com la faria servir un docent: afegeix un alumne, marca-li un lliurament amb una data posterior a la data límit i mira que surt com a Tard; comprova que ja no es pot canviar, desfés-lo i torna'l a marcar amb una data dins del termini; afegeix una pràctica nova i comprova que surt una columna més. Cada canvi ha de moure els números del resum. Després recarrega la pàgina: tot ha de continuar igual, perquè el servidor ho ha desat a `data/lliuraments.json`. Si alguna cosa no fa el que esperaves, mira si la tasca ho demanava: si no ho deia, el problema és a l'especificació, no a l'agent.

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
