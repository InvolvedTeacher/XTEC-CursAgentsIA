# T7 · Projecte «Lliuraments»

> Enunciat de la tasca de la sessió 07. La teoria i la pràctica són a [07 - RAGs i serveis de dades](../teoria/07%20-%20RAGs%20i%20serveis%20de%20dades.md): els enllaços «veure …» d'aquest enunciat porten a l'apartat corresponent d'aquests apunts.

**Objectiu:** que l'agent consulti la normativa del centre i en citi la font.

La T7 **és el darrer pas de la pràctica**: el RAG ja és configurat i indexat al repositori `lliuraments`.

> 📋 El prompt de la T7 és a [`assets/prompts-07-rag.md`](../teoria/assets/prompts-07-rag.md), apartat T7.

1. Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

   ```text
   Consulta el RAG local i escriu docs/normativa.md amb el que diu la normativa del centre sobre els retards i les faltes de puntualitat de l'alumnat. Cita literalment cada regla i indica de quin document i de quin apartat surt. Si la normativa no en diu res, escriu-ho: no t'inventis cap regla.
   ```

2. Obre el document original i comprova que les cites de `docs/normativa.md` hi són.
3. **Actualitza `AGENTS.md`.** Cada tasca que afegeix una peça al projecte l'ha de deixar documentada, perquè `AGENTS.md` és sempre al context dels agents. Amb OpenCode obert a l'arrel del projecte `lliuraments`, executa aquest prompt:

   ```text
   Revisa AGENTS.md comparant-lo amb l'estat actual del projecte (carpetes, arnès de .agents/, opencode.json i package.json, inclosos els arxius nous que encara no són a git) i actualitza'l perquè reflecteixi el que hem afegit en aquesta tasca. Canvia només el que ja no sigui cert o hi falti; no reescriguis la resta. Escriu-lo en anglès.
   ```

   Comprova que hi surt la secció *Local RAG* i la línia de `# MCPs`, i que `docs/normativa.md` surt de la normativa indexada.

4. Demana a l'agent el commit, l'etiqueta `t7` i el push (veure [Git sense comandes](../teoria/01%20-%20Agents%20IA%20i%20OpenCode.md#17-git-sense-comandes)). `.rag/` no s'hi puja; `documents/` només si els documents no són confidencials.

**Lliurable:** enllaç a l'etiqueta `t7` de `lliuraments`, amb la secció *Local RAG* i la línia de `# MCPs` a `AGENTS.md`, i `docs/normativa.md` amb la font citada, i `AGENTS.md` actualitzat.

**Ampliació (opcional):** afegeix a `documents/` una normativa de lliuraments (la del teu centre o una de curta escrita per tu: termini, penalització per dies de retard i quan ja no s'accepta un lliurament), torna a sincronitzar el RAG i crea aquesta tasca amb el prompt següent, per executar-la amb `/next-task`:

```text
Escriu a tasks/ una tasca nova, amb la mateixa plantilla que les altres i el primer id lliure, i afegeix-la a la secció "## Tasks" de PLAN.md amb l'estat [ready] i el número de prioritat següent:
Title: "Show the penalty of every late delivery according to the school rules in the local RAG."
Acceptance criteria:
- docs/normativa.md quotes the rule and names the source document
- The penalty logic is a pure function in webs/lliuraments.js
- npm test passes and includes tests for on-time, late and not-accepted deliveries
- The web shows the penalty next to every late delivery
No la implementis.
```
