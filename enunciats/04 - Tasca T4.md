# T4 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 04, que és també la pràctica de la sessió. La teoria és a [04 - MCPs GitHub, Playwright i MCP propi](../teoria/04%20-%20MCPs%20GitHub%2C%20Playwright%20i%20MCP%20propi.md): els apartats i les seccions que se citen aquí són d'aquests apunts.

**Objectiu:** connectar el projecte amb GitHub, veure la web amb un navegador real i afegir-hi un MCP propi que valida els informes de les tasques.

**Repositori:** `lliuraments`. Tot el que demana la tasca es crea allà.

**Temps:** 1 h 10 min a classe.

> **Com fer servir els prompts.** Obre OpenCode a l'arrel del projecte: `cd lliuraments` i `opencode`. Els blocs `text` són prompts: s'enganxen a OpenCode, amb l'agent **`build`**, un cada vegada i en ordre. Els blocs `bash` van al terminal. Fes la comprovació de cada pas abans de passar al següent.

## Punt de partida

| Què has de tenir | D'on surt |
|---|---|
| La web amb la llista de pràctiques (T01 `done`) i `npm test` en verd | T2 |
| L'arnès a `.agents/` i `AGENTS.md` | T2 |
| El token de GitHub a `~/.secrets/github_token` | Activitat guiada d'aquesta sessió (secció 2) |
| Els MCP de GitHub i Playwright instal·lats globalment, i la secció `# MCPs` a `AGENTS.md` | Activitat guiada d'aquesta sessió (secció 2) |

## Pas 1 · Comprova els MCP (terminal)

```bash
opencode mcp list
```

**Comprova-ho:** `github` i `playwright` surten connectats, i `AGENTS.md` té la secció `# MCPs`. Si no, repeteix l'activitat guiada (secció 2).

## Pas 2 · Una issue amb l'MCP de GitHub

Una issue descriu una funcionalitat nova, amb criteris que es puguin comprovar. Ha de ser una cosa que es pugui afegir sobre el que la web ja fa (la llista de pràctiques de la T01). **No s'implementa ara:** a la sessió 07 la convertirem en una tasca i l'agent la implementarà.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes servir l'MCP de GitHub per crear una issue al repositori actual amb aquesta funcionalitat nova: "Mostrar quants dies falten per a la data límit de cada pràctica".
Escriu el títol i la descripció en català, amb una llista de criteris d'acceptació que es puguin comprovar.
No modifiquis el codi ni creïs cap pull request.
```

**Comprova-ho:** la issue surt a la pestanya *Issues* del repositori a GitHub.

## Pas 3 · La web, vista amb Playwright

Playwright no obre arxius amb `file://`: cal servir la web per HTTP. La pàgina llegeix `data/lliuraments.json`, que és fora de `webs/`, de manera que s'ha de servir l'**arrel** del repositori. En un altre terminal, des de `lliuraments`:

```bash
npx serve .
```

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes servir l'MCP de Playwright per obrir http://localhost:3000/webs/. Comprova que es veu la llista de pràctiques ordenada per data límit i desa una captura de pantalla a docs/captures/lliuraments.png.
```

**Comprova-ho:** `docs/captures/lliuraments.png` existeix i mostra la llista. Si Playwright diu que no troba el navegador, demana a l'agent que l'instal·li amb l'eina `browser_install` de l'MCP.

## Pas 4 · Un MCP propi: `task-contract`

Un MCP propi pot obligar els agents a retornar una estructura validada (secció 6). Aquest valida l'informe final de cada tasca.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Crea un servidor MCP senzill amb Node.js anomenat task-contract a .agents/mcp/task-contract/, amb package.json, server.js, server.test.js i README.md.
- Mòduls ES ("type": "module"). Les úniques dependències permeses són l'SDK oficial @modelcontextprotocol/sdk i zod. Escriu en anglès el codi, els noms, els comentaris i el README.
- Ha d'exposar una sola eina, submit_task_report, amb:
  - taskId: string obligatori
  - status: "done", "failed" o "blocked"
  - changedFiles: array de strings
  - verification: array de strings
  - notes: string opcional
- Si l'entrada és vàlida, afegeix-la com una línia JSON a reports.jsonl i retorna un missatge d'èxit. Si no, retorna un error clar que digui quin camp falla.
- Calcula la ruta de reports.jsonl a partir de la carpeta de server.js (import.meta.url), no del directori actual: OpenCode arrenca l'MCP des d'una altra carpeta.
- Separa la validació en una funció exportada i prova-la a server.test.js amb node:test i node:assert (un informe vàlid i un d'invàlid). Afegeix al package.json de l'MCP l'script "test": "node --test".
- Executa npm --prefix .agents/mcp/task-contract install i npm --prefix .agents/mcp/task-contract test.
- Registra'l a l'opencode.json d'aquest projecte com a MCP local amb l'ordre ["node", ".agents/mcp/task-contract/server.js"], sense tocar la resta de la configuració.
- Afegeix reports.jsonl al .gitignore.
Crea només els fitxers de l'MCP; no modifiquis la web ni el package.json de l'arrel.
```

**Comprova-ho:** `npm --prefix .agents/mcp/task-contract test` passa. Surt d'OpenCode, torna-hi a entrar i comprova amb `opencode mcp list` que `task-contract` surt connectat.

## Pas 5 · Prova `task-contract`

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes servir l'eina submit_task_report de l'MCP task-contract per enviar un informe de prova: taskId "T01", status "done", changedFiles ["webs/lliuraments.js"], verification ["npm test"]. Després envia'n un amb status "finished" i explica quin error retorna.
```

**Comprova-ho:** `.agents/mcp/task-contract/reports.jsonl` té una línia (la de `T01`) i el segon informe s'ha rebutjat per `status`.

## Pas 6 · Actualitza `AGENTS.md`

Cada tasca que afegeix una peça al projecte l'ha de deixar documentada, perquè `AGENTS.md` és sempre al context dels agents.

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Revisa AGENTS.md comparant-lo amb l'estat actual del projecte (carpetes, arnès de .agents/, opencode.json i package.json, inclosos els arxius nous que encara no són a git) i actualitza'l perquè reflecteixi el que hem afegit en aquesta tasca. Canvia només el que ja no sigui cert o hi falti; no reescriguis la resta. Escriu-lo en anglès.
```

**Comprova-ho:** a la secció `# MCPs` hi ha `github`, `playwright` i `task-contract`, i la resta d'`AGENTS.md` no ha canviat.

## Pas 7 · Commit, etiqueta i push

Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

```text
Fes un commit de tots els canvis, crea l'etiqueta t4 i fes push de la branca main i de les etiquetes.
```

**Lliurable:** enllaç a l'etiqueta `t4` de `lliuraments`, amb la issue oberta a GitHub, la captura de Playwright a `docs/captures/`, l'MCP `task-contract` a `.agents/mcp/` i `AGENTS.md` actualitzat.

## Ampliació (opcional)

- **Dues issues més.** Per exemple, «Marcar la pràctica més propera a vèncer» i, si vas fer la T03 a l'ampliació de la T2, «Exportar el resum per alumne a CSV».
- **El `reviewer` fa servir els MCP.** Fes que també validi la web amb Playwright i que, en acabar cada tasca, enviï l'informe a `task-contract`. No pot engegar el servidor: l'engegues tu amb `npx serve .` abans de `/next-task`.

  Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

  ```text
  Actualitza .agents/agents/reviewer.md: a partir d'ara també valida la web amb l'MCP de Playwright a http://localhost:3000/webs/ (el servidor l'engego jo) i, en acabar cada tasca, envia l'informe amb l'eina submit_task_report de l'MCP task-contract. A permissions, afegeix regles allow per a les accions playwright_* i task-contract_*, després de la regla que ho denega tot. Escriu en anglès el que afegeixis al fitxer de l'agent.
  Afegeix a la secció # MCPs d'AGENTS.md aquesta línia, exactament en anglès:
  - task-contract MCP: the reviewer submits the final report of every task with submit_task_report.
  ```

  Surt d'OpenCode, torna-hi a entrar i executa `/next-task`: farà la T02 i l'informe ha de quedar a `reports.jsonl`.
