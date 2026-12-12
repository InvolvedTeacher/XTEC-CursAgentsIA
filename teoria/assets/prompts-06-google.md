# Prompts · Sessió 06 · Serveis de Google per a agents

Prompts de [06 - Serveis de Google per a agents](../06%20-%20Serveis%20de%20Google%20per%20a%20agents.md), en ordre i preparats per copiar i enganxar.

**Com fer-los servir**

- Els blocs `text` van a **OpenCode**, obert dins la carpeta del repositori on treballes. Els blocs `bash` i `powershell` van al **terminal**.
- Enganxa **un prompt cada vegada** i revisa el resultat abans del següent.
- Abans de començar, fes els passos de la consola de Google de la lliçó (veure [Client OAuth a Google Cloud](../06%20-%20Serveis%20de%20Google%20per%20a%20agents.md#1-client-oauth-a-google-cloud); per a l'ampliació de Gmail, també [OAuth (Gmail)](../06%20-%20Serveis%20de%20Google%20per%20a%20agents.md#3-oauth-gmail)): els prompts necessiten l'identificador i el secret del client OAuth a `.secrets/`.
- No cal instal·lar res: els MCP de Google són remots. L'ampliació de Gmail necessita Node.js 24.18 o superior (`node --version`).

---

## Activitat guiada · Repositori `lliuraments`

Es fa directament al repositori del projecte, i els passos porten el mateix número que a les diapositives. Els passos 0 a 2 no tenen prompt: obre OpenCode a `lliuraments` i crea el client OAuth a la consola de Google. Abans del pas 3, desa l'*ID de cliente* a `.secrets/google-client-id.txt` i el *Secreto del cliente* a `.secrets/google-client-secret.txt`: un valor a cada fitxer, sense res més.

### Pas 3 · Configura els MCP de Google

```text
Afegeix a l'opencode.json d'aquest projecte els dos MCP oficials de Google, a mcp.servers:
- google-drive: remot, amb la URL https://drivemcp.googleapis.com/mcp/v1
- google-sheets: remot, amb la URL https://sheetsmcp.googleapis.com/mcp/v1
A tots dos posa-hi el mateix bloc oauth, amb aquests tres camps:
- client_id: {file:.secrets/google-client-id.txt}
- client_secret: {file:.secrets/google-client-secret.txt}
- scope: https://www.googleapis.com/auth/drive.file
Escriu les referències {file:...} tal com estan: no obris els fitxers de .secrets ni en copiïs el contingut.
Afegeix a permissions, després de les regles que ja hi hagi i en aquest ordre, aquestes dues:
- { "action": "google-drive_*", "resource": "*", "effect": "deny" }
- { "action": "google-drive_create_file", "resource": "*", "effect": "allow" }
Conserva la resta de configuració d'opencode.json.
Afegeix a AGENTS.md (crea'l si no existeix) la secció # MCPs, si encara no hi és, i dins seu aquesta línia, exactament en anglès:
- Google Drive and Google Sheets MCPs: act on my Google account with OAuth (drive.file scope). The Drive MCP can only create files; its other tools are denied in opencode.json.
```

Escriu `/reload` a OpenCode. Les dues regles de `permissions` deixen que l'MCP de Drive només creï fitxers (veure [On es defineixen els permisos](../06%20-%20Serveis%20de%20Google%20per%20a%20agents.md#on-es-defineixen-els-permisos)).

### Pas 4 · Autoritza l'accés (terminal)

Des de `lliuraments`, una ordre cada vegada. S'obre el navegador: tria el teu compte i prem «Permet».

```bash
opencode mcp auth google-drive
```

```bash
opencode mcp auth google-sheets
```

**Comprova-ho:** `opencode mcp list` mostra `google-drive` i `google-sheets` amb `connected`. Si la llista surt buida, torna a executar l'ordre.

### Pas 5 · Prova'l: un full de notes

```text
Fes servir els MCP de Google Drive i Google Sheets. Crea a Google Drive un full de càlcul nou anomenat "Notes" i omple'l amb dades de 10 alumnes ficticis de l'assignatura "Llenguatges de programació", amb notes també fictícies de dues pràctiques i un examen.
La fila 1 són les capçaleres: Alumne, Pràctica 1, Pràctica 2, Examen, Nota final. La fila 2 són els percentatges de ponderació: 20% (pràctica 1), 30% (pràctica 2) i 50% (examen). Els alumnes van a partir de la fila 3. Escriu les notes com a nombres, no com a text.
Calcula la nota final de cada alumne amb una fórmula que faci servir les cel·les dels percentatges de la fila 2, de manera que canviar una nota o un percentatge actualitzi les notes finals automàticament.
Quan acabis, dona'm l'enllaç del full.
```

**Comprova-ho:** obre l'enllaç. Les notes finals són fórmules: canvia un percentatge de la fila 2 i mira com canvien totes. Demana després a l'agent que cerqui fitxers al teu Drive: ha de respondre que no té cap eina per fer-ho.

### Pas 6 · El mateix full, al navegador integrat (demostració)

Cal l'aplicació d'escriptori d'OpenCode. Obre el full «Notes» al navegador integrat, amb la sessió de Google iniciada, i demana-ho conversant. Exemples:

- «Quins alumnes tenen la nota final per sota de 5?»
- «Ordena la taula per la nota final, de més a menys.»
- «Afegeix una columna Observacions.»

Fes-la amb dades inventades: el que l'agent llegeix s'envia al proveïdor del model. A la feina real, fes servir identificadors anònims en lloc de dades personals.

---

## Ampliació (opcional) · Gmail amb OAuth

Els passos G1 a G4 no es fan a classe.

### Pas G1 · Autoritzar Gmail (terminal)

Des de `lliuraments`. S'obre el navegador per autoritzar l'accés, només de lectura.

```bash
export GMAIL_OAUTH_PATH="$PWD/.secrets/google-client-secret.json"
export GMAIL_CREDENTIALS_PATH="$PWD/.secrets/gmail-credentials.json"
npx -y @klodr/gmail-mcp auth --scopes=gmail.readonly
```

A Windows (PowerShell):

```powershell
$env:GMAIL_OAUTH_PATH = "$PWD\.secrets\google-client-secret.json"
$env:GMAIL_CREDENTIALS_PATH = "$PWD\.secrets\gmail-credentials.json"
npx -y @klodr/gmail-mcp auth --scopes=gmail.readonly
```

### Pas G2 · MCP de Gmail

```text
Afegeix a l'opencode.json d'aquest projecte l'MCP de Gmail @klodr/gmail-mcp (https://github.com/klodr/gmail-mcp), seguint-ne la documentació. Arrenca'l amb npx -y @klodr/gmail-mcp. Registra'l a mcp.servers amb la clau gmail.
Posa a environment les rutes absolutes (fes servir pwd; l'MCP no accepta rutes relatives):
- GMAIL_OAUTH_PATH: .secrets/google-client-secret.json
- GMAIL_CREDENTIALS_PATH: .secrets/gmail-credentials.json
No executis l'autorització: ja l'he feta al terminal. Conserva la resta de configuració d'opencode.json.
Afegeix a la secció # MCPs d'AGENTS.md aquesta línia, exactament en anglès:
- Gmail MCP: read-only access to my inbox (gmail.readonly scope). Never try to send, modify or delete emails.
```

Escriu `/reload` a OpenCode. **Comprova-ho:** `opencode mcp list` mostra `gmail` connectat.

### Pas G3 · Resum del correu

```text
Fes servir l'MCP de Gmail per resumir els 10 correus més importants dels dos últims dies. Mostra'n l'assumpte.
```

**Comprova-ho:** demana-li que marqui un correu com a llegit. Ha de respondre que no té cap eina per fer-ho.

### Pas G4 · Comanda `/gmail-important`

Crea `.agents/commands/gmail-important.md` amb el contingut de la lliçó (veure [Una comanda per a Gmail](../06%20-%20Serveis%20de%20Google%20per%20a%20agents.md#5-una-comanda-per-a-gmail)), o demana-ho a l'agent:

```text
Crea l'arxiu .agents/commands/gmail-important.md amb exactament aquest contingut:
---
description: Show the 10 most important recent Gmail messages
agent: build
---
# /gmail-important — Top 10 most important Gmail messages

Use the Gmail MCP. It has read-only access.
Find the 10 most important recent emails in my inbox. Rank them, in this order, by:
1. Marked as important or starred.
2. Requiring an action, reply, decision or follow-up.
3. Sent by people rather than automated services.
4. More recent first.
Return only a numbered list with subject, sender and received date.
Do not modify, archive, mark as read, delete or reply to any email.
```

Si no hi ha l'enllaç `.opencode` → `.agents`, crea'l (veure [Compartir l'arnès amb altres programes](../02%20-%20Harness%20Engineering.md#9-compartir-larnès-amb-altres-programes-agents)). Escriu `/reload` perquè OpenCode carregui la comanda i executa `/gmail-important`.

---

## Tasca T6 · Projecte «Lliuraments»

Amb els MCP ja configurats i provats, l'agent crea el full «Lliuraments» amb el resum per alumne:

```text
Fes servir els MCP de Google Drive i Google Sheets. Crea a Google Drive un full de càlcul nou anomenat "Lliuraments".
Llegeix data/lliuraments.json i escriu-hi una fila per alumne amb: nom, pràctiques lliurades dins del termini, lliurades tard i pendents.
La fila 1 és la capçalera: Alumne, Lliurades, Tard, Pendents. Els alumnes van a partir de la fila 2.
Quan acabis, dona'm l'enllaç del full.
```

**Comprova-ho:** tria un alumne i compara els seus tres números amb `data/lliuraments.json`.

Comparteix el full «Lliuraments» amb el professor (només lectura) i comprova amb `git status` que `.secrets/` no hi apareix. Abans de tancar la tasca, actualitza `AGENTS.md`:

```text
Revisa AGENTS.md comparant-lo amb l'estat actual del projecte (carpetes, arnès de .agents/, opencode.json i package.json, inclosos els arxius nous que encara no són a git) i actualitza'l perquè reflecteixi el que hem afegit en aquesta tasca. Canvia només el que ja no sigui cert o hi falti; no reescriguis la resta. Escriu-lo en anglès.
```

I tanca la tasca:

```text
Fes un commit de tots els canvis, crea l'etiqueta t6 i fes push de la branca main i de les etiquetes.
```
