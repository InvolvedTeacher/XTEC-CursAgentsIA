# Prompts · Sessió 01 · Agents IA i OpenCode

Prompts de [01 - Agents IA i OpenCode](../01%20-%20Agents%20IA%20i%20OpenCode.md), en ordre i preparats per copiar i enganxar.

**Com fer-los servir**

- Els blocs `text` van a **OpenCode**, obert dins la carpeta del repositori on treballes. Els blocs `bash` van al **terminal**.
- Enganxa **un prompt cada vegada** i revisa el resultat abans del següent.
- Els prompts *one-shot* es fan servir en anglès, tal com es van provar. Aquí hi ha els dos que es fan amb el docent, el rellotge i la calculadora; la resta, per triar, són a [one-shot-prompts.md](one-shot-prompts.md).

---

## Activitat guiada · Practicar amb prompts *one-shot* · Repositori `ia-01-one-shot`

Correspon a l'apartat «Activitat guiada: instal·lació i prompts *one-shot*» dels apunts i a la diapositiva «Practicar amb prompts one-shot». Es fa amb el docent, al repositori de proves `ia-01-one-shot`, nou i buit. Cada prompt *one-shot* va en una sessió nova (`/new`) i amb l'agent `build`.

### Pas 1 · `.gitignore`

El primer que ha de tenir qualsevol projecte: les claus no poden arribar mai al repositori.

```text
Crea un .gitignore per a aquest projecte que ignori .secrets/, keys.env, *.env, node_modules/ i .DS_Store. Després fes-ne commit amb el missatge "chore: add .gitignore" i fes push.
```

**Comprova-ho:** `git check-ignore -v .secrets/x` ha de mostrar la línia del `.gitignore`.

### Pas 2 · El rellotge, tots alhora

```text
Create a new file named clock.html at webs folder that shows an analog circular watch updated every second and drawn on a canvas, make it look like a swiss trains watch, search on the internet the look of swiss train station clocks.
```

**Comprova-ho:** obre `webs/clock.html` al navegador. Marca l'hora correcta? S'assembla al rellotge d'una estació suïssa?

Si no fa el que demanava el prompt, demana la correcció a l'agent; no toquis el codi a mà. Dues correccions d'exemple, que fan servir `@` per indicar l'arxiu que s'ha de canviar:

```text
modify @webs/clock.html in a way that continuously updates seconds hand at 30fps showing a smooth movement instead of jumping every second
```

```text
modify @webs/clock.html so it shows the seconds hand in green instead of blue
```

### Pas 3 · La calculadora, amb una imatge de referència

Un prompt també pot portar una imatge. Abans d'enganxar-lo, copia l'arxiu [calculator.png](calculator.png) (és a `teoria/assets/` del repositori del curs) a l'**arrel** del projecte `ia-01-one-shot`. El prompt hi fa referència amb `@calculator.png`: la `@` va enganxada al nom, i la ruta és relativa a l'arrel del projecte.

```text
Create a new website at webs folder (calculator.html, calculator.css, calculator.js) with a polished calculator app using only HTML, CSS, and JavaScript. Include basic operations, decimal numbers, keyboard support, clear/delete buttons, error handling for invalid operations, responsive layout. Make it look like the calculator from image @calculator.png with the light red display and rounded keys.
```

**Comprova-ho:** obre `webs/calculator.html` al navegador i compara'l amb la imatge: té la pantalla vermell clar i les tecles arrodonides? Fes una operació amb el ratolí i una altra amb el teclat.

### Pas 4 · Un altre prompt, a triar

Tria'n un de [one-shot-prompts.md](one-shot-prompts.md) i repeteix el procés: sessió nova, prompt, prova al navegador i correccions.

---

## Tasca T1 · Projecte «Lliuraments»

La T1 és la pràctica de la sessió: el repositori `lliuraments`, nou i buit, amb l'`opencode.json`, el pla a `PLAN.md` i les dades de prova. És el repositori de totes les tasques del curs. Tots els prompts són a l'enunciat, en ordre i a punt per copiar.

👉 [enunciats/01 - Tasca T1.md](../../enunciats/01%20-%20Tasca%20T1.md)
