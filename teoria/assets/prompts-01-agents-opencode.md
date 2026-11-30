# Prompts · Sessió 01 · Agents IA i OpenCode

Prompts de [01 - Agents IA i OpenCode](../01%20-%20Agents%20IA%20i%20OpenCode.md), en ordre i preparats per copiar i enganxar.

**Com fer-los servir**

- Els blocs `text` van a **OpenCode**, obert dins la carpeta del repositori on treballes. Els blocs `bash` van al **terminal**.
- Enganxa **un prompt cada vegada** i revisa el resultat abans del següent.
- Els prompts *one-shot* de l'activitat guiada són a un altre arxiu: [one-shot-prompts.md](one-shot-prompts.md). Es fan servir en anglès, tal com es van provar.

---

## Activitat guiada · Repositori `ia-01-one-shot`

### `.gitignore`

El primer que ha de tenir qualsevol projecte: les claus no poden arribar mai al repositori.

```text
Crea un .gitignore per a aquest projecte que ignori .secrets/, keys.env, *.env, node_modules/ i .DS_Store. Després fes-ne commit amb el missatge "chore: add .gitignore" i fes push.
```

**Comprova-ho:** `git check-ignore -v .secrets/x` ha de mostrar la línia del `.gitignore`.

### Prompts *one-shot*

Primer el del rellotge, tots alhora amb el docent. Després, un altre a triar de [one-shot-prompts.md](one-shot-prompts.md). Cada un en una sessió nova (`/new`) i amb l'agent `build`.

---

## Tasca T1 · Projecte «Lliuraments»

Al repositori `lliuraments`, nou, buit i clonat. És el repositori de totes les tasques del curs. Abans dels prompts, fes-hi el `.gitignore` amb el prompt de dalt.

### T1.1 · `opencode.json` (agent `build`)

Abans, el servidor IETI ha d'estar configurat amb el seu script (és global, només cal fer-ho un cop).

```text
Crea un arxiu opencode.json en aquest projecte amb "$schema": "https://opencode.ai/config.json", "default_agent": "build" i una regla a "permissions" que demani confirmació abans de fer git push: { "action": "shell", "resource": "git push *", "effect": "ask" }.
No hi afegeixis res més: el model i el servidor IETI ja són a la meva configuració global d'OpenCode.
```

**Comprova-ho:** `opencode.json` només té `$schema`, `default_agent` i `permissions`. Al push de la T1.5, OpenCode t'ha de demanar confirmació.

### T1.2 · `PLAN.md` (agent `plan`)

Canvia a l'agent **`plan`** amb MAJ + TAB.

```text
Vull fer "Lliuraments": una aplicació web perquè un docent porti el seguiment de les pràctiques del seu grup. Mostra una taula amb una fila per alumne i una columna per pràctica, i a cada cel·la si l'alumne l'ha lliurada, si ho ha fet tard o si la té pendent. El docent marca un lliurament indicant-ne la data; un cop marcat queda bloquejat, i només es pot desfer amb un botó que demana confirmació. També pot afegir, canviar i esborrar alumnes i pràctiques. La taula mostra, per a cada alumne, quantes pràctiques té lliurades, tard i pendents, i per a cada pràctica, el percentatge de lliurament i els dies que falten per a la data límit. És una eina per a un sol usuari, que s'executa a l'ordinador del docent: no té login.
Tecnologia: HTML, CSS i JavaScript sense cap dependència ni pas de compilació, i un servidor petit de Node (només els mòduls node:http i node:fs) a server.js, a l'arrel del repositori, que serveix la web i una API JSON sota /api, i desa les dades a data/lliuraments.json. Tota la web va a la carpeta webs/. La lògica ha d'estar separada de la pàgina i del servidor perquè es pugui provar amb proves automàtiques, sense instal·lar res: amb el test runner que ja porta Node. S'engega amb npm start i s'obre a http://localhost:3000. Les dades tenen tres llistes: practices (id, title, dueDate), students (id, name, group) i deliveries (studentId, practiceId, date). Els id són números enters (1, 2, 3…) i les dates tenen el format AAAA-MM-DD. Ha de tenir l'aspecte d'un producte acabat: disseny net, adaptat a mòbil i accessible. Els noms de fitxers, carpetes i funcions, i les claus JSON, en anglès.
Fes-ne el pla amb: objectiu, estructura de carpetes, model de dades, API, estratègia de proves (què es prova automàticament i què es revisa a mà) i una llista numerada de sis funcionalitats petites, en l'ordre en què s'han de construir. Cada funcionalitat és una frase que diu què podrà veure o fer el docent quan estigui acabada; la primera només engega el servidor i mostra la taula, sense poder editar res, i entre totes sis han de cobrir tot el que he descrit. Escriu el pla en anglès. No implementis res.
```

**Comprova-ho:** el pla té les sis parts. L'agent `plan` no modifica el projecte: el pla queda a la conversa. Demana-li els canvis que calguin abans de continuar.

### T1.3 · Desa el pla (agent `build`)

Canvia a l'agent **`build`** amb MAJ + TAB, a la mateixa conversa.

```text
Desa el pla que acabes de fer a PLAN.md, a l'arrel d'aquest projecte, sense canviar-ne el contingut. No implementis res més.
```

**Comprova-ho:** `PLAN.md` és a l'arrel de `lliuraments`.

### T1.4 · Dades (agent `build`)

```text
Crea data/lliuraments.json amb dades inventades, seguint el model de dades de PLAN.md: 3 pràctiques a practices (id, title, dueDate), 5 alumnes a students (id, name, group) i una llista de lliuraments a deliveries (studentId, practiceId, date). Els id són números enters (1, 2, 3…) i les dates tenen el format AAAA-MM-DD. Inclou algun lliurament fora de termini i alguna pràctica no lliurada.
```

**Comprova-ho:** el JSON té 3 pràctiques, 5 alumnes, algun lliurament amb `date` posterior a `dueDate` i alguna combinació alumne–pràctica sense lliurament.

### T1.5 · Commit, etiqueta i push

```text
Fes un commit amb opencode.json, .gitignore, PLAN.md i data/lliuraments.json, crea l'etiqueta t1 i fes push de la branca main i de les etiquetes.
```
