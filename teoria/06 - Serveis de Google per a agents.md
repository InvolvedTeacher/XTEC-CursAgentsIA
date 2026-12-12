# 06 · Serveis de Google per a agents

> **Objectius de la sessió**
> - Conèixer les dues maneres que té un agent d'arribar a Google: un MCP amb OAuth i el navegador integrat.
> - Connectar l'agent amb Google Drive i Google Sheets amb els MCP oficials de Google i OAuth.
> - Saber on es defineixen els permisos de l'agent (l'abast i les regles de `permissions`) i què és només una instrucció.
>
> Cal haver fet la [sessió 05](05%20-%20MCPs.md).

> 📋 Tots els prompts d'aquesta sessió, en ordre, són a [`assets/prompts-06-google.md`](assets/prompts-06-google.md).

| Bloc | Temps |
|---|---|
| Explicació · dues maneres d'arribar a Google i què és OAuth (veure [Dues maneres d'arribar a Google](#dues-maneres-darribar-a-google)) | 10 min |
| Activitat guiada, passos 0 a 5 · client OAuth, MCP de Google Drive i Google Sheets, permisos, autorització i prompt de prova amb el full «Notes» (veure de [Client OAuth a Google Cloud](#1-client-oauth-a-google-cloud) a [MCP de Google Drive i Google Sheets](#2-mcp-de-google-drive-i-google-sheets)) | 25 min |
| Activitat guiada, pas 6 · el mateix full, al navegador integrat de l'aplicació d'escriptori, com a demostració (veure [Demostració: el full, al navegador integrat](#demostració-el-full-al-navegador-integrat)) | 10 min |
| Activitat · tasca T6: el resum per alumne al full «Lliuraments» | 10 min |
| **Total a classe** | **55 min** (10 min d'explicació, 35 min d'activitat guiada i demostració, i 10 min de tasca) |
| Abans de classe | Recomanat: fer els passos de la consola de Google (veure [Client OAuth a Google Cloud](#1-client-oauth-a-google-cloud)). Són clics, i a classe ocupen bona part dels 25 minuts |
| Fora de classe | Acabar la T6, si no ha donat temps. Opcional: Gmail amb OAuth (veure de [OAuth (Gmail)](#3-oauth-gmail) a [Una comanda per a Gmail](#5-una-comanda-per-a-gmail)), ≈ 1 h |

Aquest tema es fa el mateix dia que el [tema 05](05%20-%20MCPs.md): entre tots dos, 3 h.

## Dues maneres d'arribar a Google

| | MCP amb OAuth | Navegador integrat |
|---|---|---|
| Qui accedeix | Tu, amb l'abast que autoritzes | Tu, amb tota la teva sessió |
| Com treballa | Crida funcions concretes: `update_values`, per exemple, escriu tot un rang de cel·les en una sola crida | Mira la pàgina i hi fa clics i tecleja, pas a pas, com faries tu |
| Què veu | El que li deixin veure l'abast i les regles de `permissions` | Tot el que veus tu |
| Preparació | Consola de Google Cloud, client OAuth i consentiment | Iniciar sessió, i prou |
| On funciona | Terminal i aplicació d'escriptori | Només a l'aplicació d'escriptori |
| Per a què | Automatismes: funciona sense ningú davant | Treballar conversant, mirant el document |
| Ús al curs | Drive i Sheets, a l'activitat i a la T6. Gmail, com a ampliació | Demostració guiada |

Un MCP dona a l'agent **funcions específiques**: li passa les dades i rep el resultat, sense haver de mirar cap pantalla. Per això serveix per a automatismes. Amb el navegador, l'agent ha de llegir la pàgina i actuar-hi amb el ratolí i el teclat: no cal configurar res, però hi té tot el que tens tu.

### Què és OAuth?

Amb **OAuth** l'agent actua **en nom teu**. Autoritzes l'accés una vegada, en una pantalla de consentiment, i tries l'**abast** (*scope*): per exemple, `gmail.readonly` només deixa llegir el correu. L'abast és un límit real, perquè l'aplica Google i no l'agent.

Els **MCP oficials de Google** (Drive, Docs, Sheets, Slides, Gmail, Calendar…) funcionen amb OAuth. Són MCP **remots**: una URL de Google, sense instal·lar res a l'ordinador. Són els que fem servir en aquesta sessió.

> **Repositori de l'activitat guiada:** es fa directament al repositori **`lliuraments`**, no en un de nou: obre-hi OpenCode (`cd lliuraments` i `opencode`). El resultat és la tasca T6. L'identificador i el secret del client OAuth aniran a `.secrets/`, que ja és al `.gitignore`.

---

## 1. Client OAuth a Google Cloud

Un **client OAuth** identifica l'aplicació que demana permís; aquí, OpenCode. Es crea una vegada a la consola de Google Cloud, amb el compte amb què vols treballar. Cada pas porta l'adreça de la pàgina i el nom dels botons. La consola no té versió en català: els noms són els de la versió en castellà.

1. **Crea un projecte.** A <https://console.cloud.google.com/cloud-resource-manager> crea un projecte (al curs, sota l'organització XTEC). Si ja en tens un, tria'l al selector de la barra de dalt.

2. **Activa les quatre API.** Obre cada adreça i prem el botó blau **«Habilitar»**:

   - Google Drive API: <https://console.cloud.google.com/apis/library/drive.googleapis.com>
   - Google Sheets API: <https://console.cloud.google.com/apis/library/sheets.googleapis.com>
   - Google Drive MCP: <https://console.cloud.google.com/apis/library/drivemcp.googleapis.com>
   - Sheets MCP API: <https://console.cloud.google.com/apis/library/sheetsmcp.googleapis.com>

   ![Activar l'API de l'MCP de Drive](assets/images/captures/06-google-mcp-api.png)

3. **Configura la pantalla de consentiment**, només la primera vegada. A <https://console.cloud.google.com/auth/overview> la consola et demana el nom de l'aplicació, el teu correu i el tipus d'usuaris. Amb un compte de l'organització (XTEC) tria usuaris **interns**. Amb un compte personal tria usuaris **externs** i, després, a <https://console.cloud.google.com/auth/audience> (*Público*), afegeix el teu correu als usuaris de prova: si no, l'autorització falla.

4. **Crea el client.** A <https://console.cloud.google.com/auth/clients> prem **«+ Crear cliente»** i omple el formulari:

   - *Tipo de aplicación*: **«App de escritorio»**.
   - *Nombre*: `OpenCode MCP`.
   - Marca la casella **«Usar este cliente para un agente potenciado por IA»**. Google la demana per als clients que fan servir els seus MCP.
   - Prem **«Crear»**.

   ![Crear el client OAuth](assets/images/captures/06-google-oauth-agent-client.png)

5. **Desa l'identificador i el secret.** El diàleg «Se creó el cliente de OAuth» mostra l'*ID de cliente* i el *Secreto del cliente*, cadascun amb un botó per copiar-lo. El secret només es veu en aquest diàleg: no el tanquis fins que l'hagis desat.

   ![Identificador i secret del client](assets/images/captures/06-google-oauth-secret.png)

   Al repositori `lliuraments`, crea dos fitxers de text amb l'editor i enganxa-hi cada valor, sense res més:

   | Fitxer | Contingut |
   |---|---|
   | `.secrets/google-client-id.txt` | L'*ID de cliente* (acaba en `.apps.googleusercontent.com`) |
   | `.secrets/google-client-secret.txt` | El *Secreto del cliente* (comença per `GOCSPX-`) |

   Després prem **«Aceptar»**. Si has tancat el diàleg sense copiar el secret, esborra el client i crea'n un de nou.

## 2. MCP de Google Drive i Google Sheets

Fem servir dos MCP oficials de Google, perquè cadascun fa una part de la feina:

| MCP | URL | Per a què |
|---|---|---|
| `google-drive` | `https://drivemcp.googleapis.com/mcp/v1` | Crear el full de càlcul. També té eines per cercar, llegir, compartir i moure a la paperera, que aquí denegarem |
| `google-sheets` | `https://sheetsmcp.googleapis.com/mcp/v1` | Llegir i escriure valors i fórmules en un full |

L'MCP de Sheets no té cap eina per crear un full nou: el crea l'MCP de Drive.

Executa aquest prompt a OpenCode dins del projecte:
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

A la sessió 05, GitHub i Playwright es van instal·lar **globalment**. Els MCP de Google van a l'**`opencode.json` del projecte**: cada projecte fa servir el seu client OAuth i el seu compte. Amb `{file:…}`, OpenCode llegeix l'identificador i el secret dels fitxers de `.secrets/` cada vegada que arrenca: l'`opencode.json` es pot pujar al repositori sense cap clau a dins. Comprova que ha quedat així:

```json
"google-sheets": {
  "type": "remote",
  "url": "https://sheetsmcp.googleapis.com/mcp/v1",
  "oauth": {
    "client_id": "{file:.secrets/google-client-id.txt}",
    "client_secret": "{file:.secrets/google-client-secret.txt}",
    "scope": "https://www.googleapis.com/auth/drive.file"
  }
}
```

I, a `permissions`, les dues regles noves, després de les que ja hi havia:

```json
{ "action": "google-drive_*", "resource": "*", "effect": "deny" },
{ "action": "google-drive_create_file", "resource": "*", "effect": "allow" }
```

Escriu `/reload` a OpenCode.

### On es defineixen els permisos

El que l'agent pot fer amb el teu compte de Google es decideix en tres llocs. Els dos primers són **permisos**: els aplica algú altre i l'agent no els pot saltar. El tercer és una **instrucció**.

| Límit | On es defineix | Qui l'aplica |
|---|---|---|
| Abast (*scope*) | Al camp `scope` del bloc `oauth` de l'`opencode.json`. L'acceptes a la pantalla de consentiment | Google |
| Regles de `permissions` | A l'`opencode.json`: `allow`, `ask` o `deny` per a cada eina | OpenCode |
| Instrucció | A `AGENTS.md` o al prompt | Ningú: l'agent la pot saltar |

- **L'abast** `drive.file` deixa crear fitxers i modificar els que s'han creat amb aquest client. No impedeix cercar: a les proves, amb aquest abast, l'eina de cerca de l'MCP de Drive va tornar el títol i un fragment d'altres documents del compte.
- **Les regles de `permissions`** tanquen el que l'abast deixa obert. El nom d'una eina d'un MCP és `<servidor>_<eina>`: `google-drive_create_file`. La primera regla denega totes les eines de `google-drive`; la segona en torna a permetre una. Quan dues regles coincideixen, **guanya l'última**. Amb `deny`, l'agent ni tan sols veu l'eina.
- Amb aquestes dues regles, l'MCP de Drive **només pot crear fitxers**: no pot cercar, llegir, compartir ni moure res a la paperera. L'MCP de Sheets conserva totes les seves eines, i amb l'abast `drive.file` només arriba als fulls creats amb aquest client.

Per canviar què pot fer l'agent, canvia les regles o l'abast i escriu `/reload`. Si canvies l'abast, torna a autoritzar l'MCP.

### Autoritza l'accés

L'autorització es fa **una vegada per MCP, al terminal**, des de la carpeta `lliuraments`:

```bash
opencode mcp auth google-drive
```

S'obre el navegador. Tria el teu compte i, a la pantalla «… sol·licita accedir al teu Compte de Google», prem **«Permet»**. La pestanya es tanca sola i el terminal mostra `Connected to google-drive`. Després fes el mateix amb l'altre:

```bash
opencode mcp auth google-sheets
```

![Pantalla de consentiment](assets/images/captures/06-google-consentiment.png)

La pantalla diu quin permís dones: és l'abast `drive.file` del prompt. Els tokens queden desats fora del projecte, a la configuració d'OpenCode del teu usuari.

**Comprova-ho:** `opencode mcp list` (al terminal) mostra `google-drive` i `google-sheets` amb `connected`. Si la llista surt buida, torna a executar l'ordre: la primera vegada el servidor encara pot estar arrencant.

Si el terminal diu `OAuth state mismatch` o el navegador mostra «Authorization failed», has fet servir una pestanya d'un intent anterior: tanca-la i torna a executar l'ordre.

### Prova'l: un full de notes

Abans de fer-lo servir al projecte, comprova que els MCP creen i escriuen. Executa aquest prompt a OpenCode dins del projecte:
```text
Fes servir els MCP de Google Drive i Google Sheets. Crea a Google Drive un full de càlcul nou anomenat "Notes" i omple'l amb dades de 10 alumnes ficticis de l'assignatura "Llenguatges de programació", amb notes també fictícies de dues pràctiques i un examen.
La fila 1 són les capçaleres: Alumne, Pràctica 1, Pràctica 2, Examen, Nota final. La fila 2 són els percentatges de ponderació: 20% (pràctica 1), 30% (pràctica 2) i 50% (examen). Els alumnes van a partir de la fila 3. Escriu les notes com a nombres, no com a text.
Calcula la nota final de cada alumne amb una fórmula que faci servir les cel·les dels percentatges de la fila 2, de manera que canviar una nota o un percentatge actualitzi les notes finals automàticament.
Quan acabis, dona'm l'enllaç del full.
```

![El full «Notes» que ha creat l'agent](assets/images/captures/06-google-full-notes.png)

**Comprova-ho:** obre l'enllaç que et dona l'agent. Les notes finals han de ser fórmules: canvia un percentatge de la fila 2 i mira com canvien totes. Mira també que hi siguin les cinc capçaleres: si en falta alguna, demana-la a l'agent. El full és a l'arrel de «La meva unitat» del teu Drive. Per comprovar les regles, demana a l'agent que cerqui fitxers al teu Drive: ha de respondre que no té cap eina per fer-ho.

> ⚠️ **Privacitat: què veu l'agent.** Tot el que l'agent llegeix, amb un MCP o a la pàgina, s'envia al proveïdor del model. Sense les regles de `permissions`, l'agent pot cercar al teu Drive i rebre el títol i un fragment de qualsevol document. Mantén les regles, fes les proves amb dades inventades i, a la feina real, fes servir **identificadors anònims en lloc de dades personals**.

## Demostració: el full, al navegador integrat

> Pas 6 de l'activitat guiada, com a demostració. Cal l'aplicació d'escriptori d'OpenCode: l'OpenCode de terminal no té navegador integrat (veure [MCP de Playwright](05%20-%20MCPs.md#4-mcp-de-playwright), a la sessió 05).

El full «Notes» que l'agent acaba de crear amb els MCP també es pot obrir al navegador integrat, al costat de la conversa. No cal client OAuth ni cap clau: el professor hi inicia sessió amb el seu compte de Google, una vegada, i l'agent treballa sobre la pàgina que tots dos veuen.

Exemples del que s'hi pot demanar:

- «Quins alumnes tenen la nota final per sota de 5?»
- «Ordena la taula per la nota final, de més a menys.»
- «Afegeix una columna Observacions.»

| | MCP de Google | Navegador integrat |
|---|---|---|
| Com treballa | Crida funcions concretes de l'MCP | Mira la pàgina i hi fa clics, pas a pas |
| Què veu l'agent | El que tornen les eines permeses, amb l'abast autoritzat | Tot el que hi ha a la teva sessió de Google |
| Què pot fer | El que permeten l'abast i les regles de `permissions` | Tot el que pots fer tu amb el ratolí i el teclat |
| Sense ningú davant | Sí | No |

> ⚠️ **Privacitat.** El que l'agent llegeix a la pàgina s'envia al proveïdor del model, i al navegador no hi ha cap regla que li amagui res. Un full de notes té dades d'alumnes: per a la demostració, dades inventades; a la feina real, identificadors anònims en lloc de dades personals.

Amb els MCP hi ha dos **permisos** que limiten l'agent: l'abast i les regles de `permissions` (veure [On es defineixen els permisos](#on-es-defineixen-els-permisos)). Amb el navegador no n'hi ha cap: l'únic límit és el que li dius, i això és una **instrucció**. Una instrucció normalment se segueix, però l'agent la pot saltar, i un text maliciós dins d'un document el pot convèncer del contrari. Limita amb permisos, no només amb instruccions.

### Una configuració per al dia a dia

A l'activitat, l'MCP de Drive només pot crear fitxers. Un docent que vol treballar amb els seus documents (crear-los, llegir-los, modificar-los i esborrar-los) necessita més eines, però no totes igual de lliures:

| Efecte | Eines de Drive | Què passa |
|---|---|---|
| `allow` | Crear, cercar i llegir fitxers | La feina habitual, sense interrupcions |
| `ask` | Modificar, copiar i moure a la paperera (i qualsevol altra eina) | OpenCode et demana confirmació cada vegada |
| `deny` | Compartir i demanar accés | L'agent no té l'eina: res surt del teu Drive |

```json
"permissions": [
  { "action": "google-drive_*", "resource": "*", "effect": "ask" },
  { "action": "google-drive_create_file", "resource": "*", "effect": "allow" },
  { "action": "google-drive_search_files", "resource": "*", "effect": "allow" },
  { "action": "google-drive_get_file_metadata", "resource": "*", "effect": "allow" },
  { "action": "google-drive_read_file_content", "resource": "*", "effect": "allow" },
  { "action": "google-drive_share_file", "resource": "*", "effect": "deny" },
  { "action": "google-drive_request_access", "resource": "*", "effect": "deny" },
  { "action": "google-sheets_batch_clear_values", "resource": "*", "effect": "ask" }
]
```

La primera regla posa totes les eines de Drive en `ask`; les altres hi fan excepcions. L'última demana confirmació abans de buidar cel·les d'un full. Tingues en compte tres coses:

- **L'abast.** Amb `drive.file` l'agent només modifica els fitxers creats amb aquest client. Per treballar amb els documents que ja tens cal l'abast `https://www.googleapis.com/auth/drive`, que dona accés a tot el Drive: canvia el camp `scope` i torna a autoritzar.
- **La paperera.** L'MCP de Drive no esborra definitivament: mou a la paperera, i des d'allà es pot recuperar durant 30 dies.
- **Les dades.** Amb `allow` a cercar i llegir, el contingut dels teus documents arriba al proveïdor del model. Fes servir aquesta configuració en un compte o una carpeta sense dades personals d'alumnes, o amb identificadors anònims.

No és un pas de l'activitat: és un punt de partida per quan facis servir els MCP amb els teus fitxers.

## 3. OAuth (Gmail)

Google també té un MCP oficial de Gmail. En aquesta ampliació en fem servir un de comunitari, que s'executa a l'ordinador i deixa triar l'abast en autoritzar. Cal Node.js 24.18 o superior (`node --version`) i un segon client OAuth, que es descarrega com a JSON.

> **Ampliació.** Els apartats [OAuth (Gmail)](#3-oauth-gmail), [MCP de Gmail](#4-mcp-de-gmail) i [Una comanda per a Gmail](#5-una-comanda-per-a-gmail) no es fan a classe. Fer-los amb el teu compte és opcional, i la T6 no els necessita.

> ⚠️ **Privacitat.** Quan l'agent llegeix o resumeix correus, el contingut s'envia al proveïdor del model. Si el compte de l'escola té correus amb dades d'alumnes o famílies, fes la pràctica amb un **compte personal o de proves**.

1. A *APIs i serveis › Biblioteca*, activa **Gmail API**.

   ![Gmail API](assets/images/captures/06-gmail-api.png)

2. *APIs i serveis › Credencials › Crear credencials › ID de client OAuth*. La primera vegada et demana configurar la pantalla de consentiment. Amb un compte de l'organització (XTEC) tria **Internal**. Amb un compte personal tria **External** i, a *Audience › Test users*, afegeix el teu correu (si no, l'autorització falla). En mode *Testing*, els tokens caduquen als **7 dies** i caldrà tornar a autoritzar.
3. Torna a *Crear credencials › ID de client OAuth › Aplicació d'escriptori*.

   ![Client OAuth](assets/images/captures/06-google-oauth-client.png)

4. Descarrega el JSON i guarda'l a `.secrets/google-client-secret.json` del repositori `lliuraments`.

## 4. MCP de Gmail

Fem servir [`@klodr/gmail-mcp`](https://github.com/klodr/gmail-mcp). L'autorització es fa **una vegada, al terminal**, i és en aquest moment que decidim què pot fer l'MCP. Amb `--scopes=gmail.readonly`, Google només li dona permís de lectura i l'MCP ni tan sols ofereix a l'agent les eines per enviar, moure o esborrar correus. Aquest és el límit real; el que diguem en un prompt només és una instrucció.

Al terminal, des de `lliuraments` (macOS i Linux):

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

S'obre el navegador per autoritzar l'accés. Els tokens queden a `.secrets/gmail-credentials.json`, dins del projecte i ignorats pel `.gitignore`.

Executa aquest prompt a OpenCode dins del projecte:
```text
Afegeix a l'opencode.json d'aquest projecte l'MCP de Gmail @klodr/gmail-mcp (https://github.com/klodr/gmail-mcp), seguint-ne la documentació. Arrenca'l amb npx -y @klodr/gmail-mcp. Registra'l a mcp.servers amb la clau gmail.
Posa a environment les rutes absolutes (fes servir pwd; l'MCP no accepta rutes relatives):
- GMAIL_OAUTH_PATH: .secrets/google-client-secret.json
- GMAIL_CREDENTIALS_PATH: .secrets/gmail-credentials.json
No executis l'autorització: ja l'he feta al terminal. Conserva la resta de configuració d'opencode.json.
Afegeix a la secció # MCPs d'AGENTS.md aquesta línia, exactament en anglès:
- Gmail MCP: read-only access to my inbox (gmail.readonly scope). Never try to send, modify or delete emails.
```

Escriu `/reload` a OpenCode, comprova amb `opencode mcp list` que `gmail` surt connectat i executa aquest prompt a OpenCode dins del projecte:
```text
Fes servir l'MCP de Gmail per resumir els 10 correus més importants dels dos últims dies. Mostra'n l'assumpte.
```

**Comprova-ho:** demana-li que marqui un correu com a llegit. Ha de respondre que no té cap eina per fer-ho.

## 5. Una comanda per a Gmail

Crea l'arxiu `.agents/commands/gmail-important.md`. OpenCode només troba les comandes a `.opencode/`: si `lliuraments` encara no té l'enllaç `.opencode` → `.agents`, crea'l com a la sessió 02 (veure [Compartir l'arnès amb altres programes](02%20-%20Harness%20Engineering.md#9-compartir-larnès-amb-altres-programes-agents)).

```markdown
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

Escriu `/reload` perquè OpenCode carregui la comanda i executa `/gmail-important`.

> Fixa't que hi ha dos límits. L'última línia de la comanda és una **instrucció**: l'agent normalment la segueix, però un correu maliciós podria intentar convèncer-lo del contrari. El *scope* `gmail.readonly` és un **permís**: encara que l'agent ho intentés, no podria. Quan un MCP pot fer coses irreversibles, limita'l sempre amb permisos, no només amb instruccions.

## Tasca de la sessió · Projecte «Lliuraments» (T6)

Amb els MCP configurats i provats, a la T6 l'agent crea el full «Lliuraments» i hi escriu el resum per alumne del projecte. L'enunciat de la T6 és a [enunciats/06 - Tasca T6.md](../enunciats/06%20-%20Tasca%20T6.md).

## Resum

- Dues maneres d'arribar a Google: un MCP amb OAuth (funcions concretes, amb l'abast que autoritzes) i el navegador integrat (tu, amb tota la sessió).
- Els MCP oficials de Google són remots i funcionen amb OAuth: un client a Google Cloud, una autorització al navegador i res a instal·lar.
- L'MCP serveix per a automatismes; el navegador integrat, per treballar conversant, i només a l'aplicació d'escriptori.
- Les credencials de Google, sempre a `.secrets/` i al `.gitignore`. L'`opencode.json` hi fa referència amb `{file:…}` i no conté cap clau.
- Els MCPs de cada projecte van al projecte; els que fas servir a tot arreu (GitHub, Playwright), globals.
- Tot el que l'agent llegeix arriba al proveïdor del model: dades inventades a les proves, i identificadors anònims en lloc de dades personals.
- Els permisos es defineixen a l'`opencode.json`: l'abast (`scope`), que aplica Google, i les regles de `permissions` (`allow`, `ask`, `deny`), que aplica OpenCode. Limita l'agent amb permisos, no només amb instruccions.
