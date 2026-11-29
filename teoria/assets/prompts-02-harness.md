# Prompts · Sessió 02 · Harness Engineering

Prompts de [02 - Harness Engineering](../02%20-%20Harness%20Engineering.md), en ordre i preparats per copiar i enganxar.

**Com fer-los servir**

- Els blocs `text` van a **OpenCode**, obert dins la carpeta del repositori (`ia-02-harness-sdd` per a l'exemple, `lliuraments` per a la tasca). Els blocs `bash` i `powershell` van al **terminal**.
- Enganxa **un prompt cada vegada**, en ordre, i fes la comprovació abans de passar al següent.
- Els prompts són en català, però demanen en **anglès** el contingut dels fitxers que es creen (agents, comandes, skills, `AGENTS.md`, codi) i els noms de fitxers, funcions i claus JSON. Els noms que ja surten als prompts (`orchestrator`, `docs/tasks.json`, `"pending"`…) no es tradueixen.
- Després de canviar agents, comandes o skills, surt d'OpenCode i torna-hi a entrar perquè els carregui.

---

## Exemple · L'arnès d'exemple en marxa (secció 10)

### `.gitignore`

El mateix de la sessió 01, al repositori nou `ia-02-harness-sdd`.

```text
Crea un .gitignore per a aquest projecte que ignori .secrets/, keys.env, *.env, node_modules/ i .DS_Store. Després fes-ne commit amb el missatge "chore: add .gitignore" i fes push.
```

### `/implement` · El rellotge suís

Primer copia la carpeta `teoria/.agents` del repositori del curs a l'arrel del teu i crea l'enllaç `.opencode` (secció 10, pas 2). Surt i torna a entrar a OpenCode.

```text
/implement Crea un fitxer nou anomenat clock.html a la carpeta webs que mostri un rellotge analògic circular, dibuixat en un canvas i actualitzat cada segon. Ha de semblar un rellotge de les estacions de tren suïsses: busca a internet com són. Escriu el codi, els noms i els comentaris en anglès.
```

**Comprova-ho:** el `coordinator` fa un pla i delega als subagents. Obre `webs/clock.html` al navegador.

---

# Tasca T2 · Projecte «Lliuraments»

La T2 és la pràctica de la sessió: munta de zero l'arnès SDD al repositori `lliuraments`. Tots els prompts són a l'enunciat, en ordre i a punt per copiar.

👉 [enunciats/02 - Tasca T2.md](../../enunciats/02%20-%20Tasca%20T2.md)
