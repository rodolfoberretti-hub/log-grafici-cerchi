# A variable geometry for an intuitive, readable and faithful representation of the log files of complex systems: drones, ships, submarines, spacecraft

**Circle grid and compact log file, for any complex craft: drones, ships, submarines, spacecraft and planetary robots, with a suitable mathematical design for each craft. The same method can act as a graphical black box for artificial intelligence agents.** (see [Outlook](#outlook-a-graphical-black-box-for-ai-agents))

**Author:** Rodolfo Berretti · ORCID [0009-0008-3313-1951](https://orcid.org/0009-0008-3313-1951) · **Version 1.0, 7 December 2026**

**Preprint on Zenodo:** English DOI [10.5281/zenodo.25022357](https://doi.org/10.5281/zenodo.25022357) · Italian DOI [10.5281/zenodo.25013413](https://doi.org/10.5281/zenodo.25013413)

**Versione italiana di questa pagina:** [README.md](README.md)

This is a graphic log file for complex systems that can be read at a glance and stays faithful to the recorded measurements. The system measures and decides; the log file records and encodes; whoever supervises receives, verifies and rebuilds the figures.

**The application example is a mission to Mars**: a descent module and three robots, with 144 parameters on 4 pages of 6 areas × 6 parameters each. Mars is the test bench, not the limit of the idea: the same method transfers to other complex craft (drones, ships, submarines, spacecraft) through an appropriate mathematical design (see [The geometric principle](#the-geometric-principle)).

Compared with the previous version ([sound alerts in graphic log files](https://github.com/rodolfoberretti-hub/alert-sonori-log-grafici)), this version adds two things:

1. **circle cells with the parameter names**, which make the parameters in difficulty stand out at once;
2. **a compact log file**, optimized to travel to the base.

As a whole, the software organizes the passage of information from the autonomous system to the human analyst: decisions are taken on board; on the ground one sees at once where the system is giving way, and every event can be reconstructed, frame by frame, with the recorded measurements.

> **This is a demonstration architecture, concrete and verifiable, on simulated data.** It is not a system certified for space missions and has not yet been validated on a real mission or on real hardware. Names, values and scenarios are invented and declared, only to test the method.

## The demo

| Page | Address |
|---|---|
| Landing page | https://rodolfoberretti-hub.github.io/log-grafici-cerchi/ |
| Demo in English | https://rodolfoberretti-hub.github.io/log-grafici-cerchi/en.html |
| Demo in Italian | https://rodolfoberretti-hub.github.io/log-grafici-cerchi/it.html |

Each demo is a single HTML file. It opens in any browser, with nothing to install. The two languages have the same functions and read the same log files.

## The geometric principle

1. **Reference and thresholds for each parameter.** At design time each sensor gets a reference and three thresholds: **B0**, the physiological variation (here half of B1); **B1**, attention; **B2**, the limit. They are chosen from the known behaviour of the sensor: frequent, rare or situation-dependent noise.
2. **A common scale.** The deviation from the reference, whatever its unit (volts, degrees, metres per second…), is brought onto a common scale: B0 is 1, B1 is 2, B2 is 3. Between thresholds the scale is linear; beyond B2 it is logarithmic, so even a very large deviation stays inside the drawing. The sign tells whether the value is decreasing or increasing.
3. **The shape follows the scale.** The position on the common scale decides the shape: which zone of the circle is filled, how long the strip is, which colour the cell takes. This is why parameters with different units can be compared at a glance.
4. **The geometry is variable.** The same mathematics can be drawn with different shapes: here circles and strips; in the author's other works the circular scheme and the control grid. One chooses the shape that best *shows* where the system is giving way; the exact measurement comes from the table of values.
5. **Faithfulness.** The calculation is deterministic and identical on board and on the ground: the same measurement always gives the same figure. This is why it is enough to transmit the coded frames and the values, and the base rebuilds identical figures.
6. **Transferability.** Another domain needs references and thresholds for each sensor, the groups of physically linked parameters (to tell a faulty sensor from a real fault) and the non-return combinations. This is the mathematical design to be done case by case.

**Formulas of the common scale.** Let R be the reference, x the measurement and s = |x − R| the absolute deviation; the thresholds are B0 = B1/2, B1 and B2. The position u on the common scale is:

- u = s / B0, for s ≤ B0;
- u = 1 + (s − B0) / (B1 − B0), for B0 < s ≤ B1;
- u = 2 + (s − B1) / (B2 − B1), for B1 < s ≤ B2;
- u = 3 + ln(s / B2), for s > B2.

The sign of x − R gives the direction: to the left if the value decreases, to the right if it increases. In the demo the simulated values reach at most u = 4, that is a deviation of about 2.72 times B2. The inverse formula, from the scale to the value, is the function `eOf` in the file `en.html`.

## Circle cells

**Why circles.** The method follows one principle: it is better to *see* than to *search*. This is why we introduced a grid of circles, which makes the parameters in difficulty stand out at once. The colour fills the circle from the centre outwards, so the more serious the parameter, the more coloured surface shows.

Compared with the rectangular grid of strips, the size of the deviation is slightly harder to judge in a circle. This is not a problem, because the table of parameters with their recorded measurements always travels with the graphic log file. The grid shows at once where the system is giving way; the table gives the exact measurement.

Each cell of the grid is a circle divided into three concentric zones. Each zone matches one threshold and is filled when the parameter crosses it:

| Zone | Meaning | Colour |
|---|---|---|
| inner disc | within B1, regular | green (light green within B0, the physiological variation) |
| first ring | beyond B1, up to B2 | orange |
| outer ring | beyond B2 | red |

The colour fills from the centre outwards, so you can read the level from how full the circle is.

A **black dot** (white when the circle is all red) marks the value: left of the centre when the parameter is decreasing, right when it is increasing, and farther from the centre the larger the deviation (B1 on the edge of the disc, B2 on the edge of the first ring). The centre of the circle is marked by a small thin cross, which cannot be mistaken for the dot. A grey striped circle means the measurement is **doubtful**: the sensor disagrees with the parameters of its group, is under check, or has been declared not valid.

**Names in the cells.** On each dedicated page the parameter name sits above its cell, horizontally, on two lines if long. The coordinate (A1, D2…) sits in the corner of the cell. The functional areas are written vertically, in bold, on the left of each row, with the letter on top and a bar in the colour of the worst parameter of the area. The page takes 23.1 cm of 28.6.

Below the circle, across the full width of the cell, the cell shows two figures:

- the **time to the point of no return**;
- the **value at the point of no return**.

On a 14.1-inch portrait screen viewed at 50 cm, these two figures subtend 18′ and 17′ of visual angle, the parameter names 16′ and the area names 19′. Display ergonomics standards (ISO 9241-303:2011, clause 5.5.4, character height; ANSI/HFES 100-2007) give 20–22′ as the recommended value and 16′ as the acceptable minimum: the demo's text is therefore above the minimum, not yet at the recommended value.

## Emergencies and "Acknowledge"

Whoever watches at the base must never miss an emergency and must see them in the right order. This is why the grid shows **one emergency at a time** and puts the others in a **queue**:

- when a system crosses B2, its page opens by itself (if "Open automatically the page with a parameter beyond B2" is ticked) and **stays fixed**: a second alarm does not take the screen away while the operator is reading;
- a **more severe** emergency instead takes the screen at once, and the open one goes back to the queue;
- queued emergencies are shown in the band at the top (box with a blinking border and the label "queued") and in the red line below the controls, which says which emergency is open and which are waiting;
- **"Acknowledge"** confirms that the open emergency has been seen and moves to the next one in the queue; a tap on the queued box does the same. It also stops the sound playing.

The queue is ordered by: the severity of the consequence, decided at design time (4: loss of the lander, no way home; 3: loss of the link with Earth; 2: loss of a robot; 1: loss of scientific data); the time to no return; how far the worst parameter is beyond B2; the coherence with the parameters of its group.

Example, scenario A: at T+42 h Robot 2 opens (wheel motor current beyond B2, class 2). At T+43 h the module loses margin on the link with Earth (class 3): it takes the screen and Robot 2 is queued. After "Acknowledge" on the module, Robot 2 appears in the same screen.

## Sound alerts

There are only two sounds:

- **3 high tones** (880 Hz, 0.2 s each): a parameter crosses B2;
- **a long low tone** (220 Hz, 5 s): the signal between the lander and Earth is lost.

The 3 tones also sound when the base **reviews the received log**: moving forward with ▶ or with "Next beyond B2", on the frame where a parameter crosses B2. Moving back or dragging the slider plays nothing, to avoid a burst of tones.

When the signal is lost (option "Loss of signal at T+50 h, with no recovery"), the base sees only the last frame received and writes in its own **register**, as a ground event separate from the on-board events, the last frame received (T+50 h) and the time it noticed the interruption (T+51 h, first missing frame). "Save frame" then saves the last frame received with this line, never a frame the base did not get.

## The log file

### On board: the file to transmit

**"Store the log file to transmit"** saves `mars-log.rcap.gz`. It holds the coded frames and the **exact values** of all 144 parameters (64-bit, identical bit for bit to the on-board ones), not the drawings: the base has the same rules as the on-board system, so it redraws everything itself.

Sizes:

- one coded frame is 168–207 bytes (9 bits for each of the 144 parameters, plus alarms and decisions);
- the exact values of one frame are 1,152 bytes;
- 61 frames, compressed, take **7,127 bytes** in scenario A and **8,053 bytes** in scenario B;
- the same log with all the drawings would be about 15 MB.

Every frame carries its own SHA-256 fingerprint, covering code and values, and one more SHA-256 fingerprint covers the whole file.

The file is written by the lander, so it cannot contain the loss of signal: if the signal does not come back, the file does not arrive. The loss is recorded by the base, in its register.

### At the base: rebuilding the log

**"Base: open the received log"** asks you to choose the received file. It does three things:

1. It **checks the structure and the fingerprints.** First the structure: header, number of frames, lengths, 144 values per frame, times in order, no bytes missing or extra; a malformed file is rejected, with the reason, without being interpreted. There are also limits, so that a crafted file cannot fill the memory: at most 16 MB compressed, 64 MB decompressed (decompression stops as soon as it goes over) and 20,000 frames. A 61-frame log is about 8 kB compressed and 84 kB decompressed. Then the fingerprints of the file and of each frame. A frame whose fingerprint does not match is **blocked**: "FRAME NOT VERIFIED" is shown instead, and its figure, states, decisions and values are neither shown nor used for the following frames.
2. It **shows the log on screen**, frame by frame, with arrows, a slider and the "Next beyond B2" key, with the 3 tones where a parameter crosses B2. It redraws every frame. Each frame gets the summary band, the **highlighted page at full width** (the page with the worst parameter beyond B1), the four grids as a summary, the list of parameters out of range and the **full table of values**.
3. **On request**, with "Save the rebuilt log (HTML)", it saves the result as `mars-log-rebuilt.html`.

On a 24-inch Full HD monitor at 60 cm, in the highlighted page the time and value at the point of no return reach 18′ and 17′ in the on-screen view and 20′ and 19′ in the saved file; the parameter names 17′ and 18′ respectively.

The rebuilt figures are **identical, character by character,** to the on-board ones: 305 figures out of 305 (61 frames × 5 figures), checked in both scenarios.

Changing a single bit in the code or in a value of a frame is detected twice, in that frame's fingerprint and in the fingerprint of the whole file, and the frame is blocked. "Gzip bombs" (80 MB of zeros compressed into 80 kB, stopped at the 64 MB limit in a tenth of a second), compressed files over 16 MB, more than 20,000 frames declared, truncated files, extra bytes, more frames declared than present, zero frames, code lengths out of range, 143 values instead of 144, frames out of order, a structurally wrong code even with a recomputed fingerprint, and damaged compression are all rejected with the reason. 300 random files: all rejected, no unexpected errors.

**Fingerprints and signature.** SHA-256 fingerprints show that the file matches the fingerprints it contains, **not who produced it**: whoever alters a frame could also recompute its fingerprints. In a real application the lander signs the file with a private key (for example Ed25519) and the base checks the signature with the public key loaded at design time. This demo does not sign, because in a public page the private key would be visible to everyone and the signature would prove nothing.

The rebuilt table matches the on-board one **digit by digit**: 10,553 rows per scenario (61 frames × 173 rows), no differences. Values travel at 64 bits because with 16 or 32 bits about 250 values per scenario, lying halfway between two digits, rounded differently.

### Example files

The repository holds the two files to transmit:

- `marte-log-scenario-A.rcap.gz`
- `marte-log-scenario-B.rcap.gz`

To try one, open it in the demo with "Base: open the received log". The same files work in both languages.

The [Italian README](README.md#formato-del-file-rcap) describes the file format (`RCAPLOG2`) byte by byte.

## Verification

### Done

The files `verifica_esempi.py`, `verifiche.js`, `azioni_casuali.js` and `package.json` contain the tests that check the properties stated in this README: an independent check of the example files in Python, using only the standard library, and 18 automatic checks for each of the two pages, Italian and English (36 in all), with Node.js and Playwright in the Chromium browser. All passed on 7 December 2026; on the previous version of the page 6 of them fail, so the tests can find defects. A random-action test on all the controls of both pages (24,000 actions) found no errors. The author also checked the page by eye on a phone held horizontally. Instructions (in Italian) are in [`VERIFICHE.md`](VERIFICHE.md):

```
python3 verifica_esempi.py
npm install && npm test
```

### Still to do

- **Reading test with people** (about 10): time to find the parameter beyond B2 and errors in telling whether a parameter decreases or increases, with circles and with strips.
- **Other browsers:** the automatic tests run on Chromium; Firefox and Safari have not yet been tested automatically.
- **Real data:** real sensor measurements and real telemetry instead of simulated values.
- **Real link:** delays, losses and recoveries of the signal on a real channel.
- **Cryptographic signature** of the log file.
- **Validation on hardware** and qualification for operational use.

## Outlook: a graphical black box for AI agents

In the author's method the geometric figure has two functions: recognising (an entity, a scenario, a decision) and controlling parameters during operation. The two functions can be used separately or together. The recognition function was proposed for a robotic arm that recognises a container. There R.C.A.P. acts as a deterministic verification layer downstream of the AI: the AI forms a hypothesis, and R.C.A.P. confirms it, rejects it or suspends it (yes, no, doubt). Every decision remains traceable parameter by parameter (*R.C.A.P.: A Deterministic Configurational Verification Principle Beyond Artificial Intelligence*, DOI [10.5281/zenodo.21384207](https://doi.org/10.5281/zenodo.21384207)). The control function is the one demonstrated in this repository.

Applied together to AI agents that act autonomously, they form a graphical black box. At design time, n measurable functions of the agent are chosen and grouped by functional area, each with predetermined B0, B1, B2 thresholds. The circle grid records how they evolve over time, and every decision of the agent is verified before it becomes an action.

A first state-of-the-art search (9 December 2026) covered tools, scientific literature and patents. It found no proposal that brings together:
- a common B0, B1, B2 scale that makes different quantities comparable;
- a geometry designed so that problems are seen before they are searched for;
- coherence groups, to tell a real fault from a faulty indicator;
- non-return combinations with the time to no return, which for an AI becomes the time left before an irreversible action;
- compact transmission, with the figures rebuilt identically by whoever checks them.

The search was made on 9 December 2026 with a general search engine, with keywords in English, on three sources: tools for monitoring AI agents, scientific literature (arXiv and conference proceedings) and patents (Google Patents). Patent classifications were not used, and applications not yet published are not covered. The closest works found are: SafetyDrift, which calls "points of no return" the states from which an agent's violation is very likely, but treats them as probabilities; ProbGuard, which predicts the risk of unsafe states and stops the agent beyond a threshold; the IETF draft *Agent Audit Trail*, a log format for agents with a SHA-256 hash chain; glyphs that show anomalies in multivariate data, such as Z-Glyph; the patents US12450494B1 (risk score for the actions of AI agents) and US20050275655A1 (glyphs, also in circular coordinates, for monitoring). None of them brings the five elements together.

The proposal comes at a precise moment. The European regulation on artificial intelligence (Regulation (EU) 2024/1689) requires high-risk systems to record events automatically (Article 12) and to allow human oversight (Article 14). After Regulation (EU) 2026/1744 (Digital Omnibus), these obligations apply from 2 December 2027 to the high-risk systems of Annex III and from 2 August 2028 to those embedded in the products of Annex I. The regulation requires logs, but does not say how to make them readable for those who supervise: this is the space for the graphical black box.

The graphical method itself does not change with the domain: it always faithfully represents the measurements and thresholds it receives. If a result is wrong, the cause lies in the thresholds, not properly calculated for the scenario, or in the measurements, not in the graphical form. This is why thresholds must be designed and verified for each domain and each scenario.

The individual elements have precedents; the possible novelty lies in their combination. The proposal is published openly.

## Reference publications

- *Multiple graphical log files for several independent, autonomously managed complex systems*, DOI [10.5281/zenodo.24477890](https://doi.org/10.5281/zenodo.24477890)
- Italian version: DOI [10.5281/zenodo.24476255](https://doi.org/10.5281/zenodo.24476255)
- Circular scheme: Italian DOI [10.5281/zenodo.24398663](https://doi.org/10.5281/zenodo.24398663), English DOI [10.5281/zenodo.24399196](https://doi.org/10.5281/zenodo.24399196)
- *R.C.A.P.: A Deterministic Configurational Verification Principle Beyond Artificial Intelligence* (container recognition), DOI [10.5281/zenodo.21384207](https://doi.org/10.5281/zenodo.21384207)
- Patent 1183052: DOI [10.5281/zenodo.18519910](https://doi.org/10.5281/zenodo.18519910)

### Other references

- Dhodapkar and Pishori (2026). *SafetyDrift.* arXiv 2603.27148. <https://arxiv.org/abs/2603.27148>
- Wang, Wei, Poskitt and Sun. *ProbGuard.* arXiv 2508.00500. <https://arxiv.org/abs/2508.00500>
- Sharif, R. *Agent Audit Trail*, individual IETF draft (revision of 21 November 2026). <https://datatracker.ietf.org/doc/html/draft-sharif-agent-audit-trail>
- Cao et al. (2018). *Z-Glyph*, Information Visualization. <https://vaclab.unc.edu/publication/iv_2018_cao/>
- Patent US12450494B1. <https://patents.google.com/patent/US12450494B1/en>
- Patent US20050275655A1. <https://patents.google.com/patent/US20050275655A1/en>
- Regulation (EU) 2024/1689 on artificial intelligence (AI Act), Articles 12 and 14. <https://eur-lex.europa.eu/eli/reg/2024/1689/oj>
- Regulation (EU) 2026/1744 (Digital Omnibus on AI); European Commission, *AI Omnibus enters into force*. <https://digital-strategy.ec.europa.eu/it/news/ai-omnibus-enters-force>
- ISO 9241-303:2011, *Ergonomics of human-system interaction — Part 303: Requirements for electronic visual displays.*
- ANSI/HFES 100-2007, *Human Factors Engineering of Computer Workstations.*

## Licence

© 2026 Rodolfo Berretti · version 1.0 of 7 December 2026. The project uses two licences:

- **Methodology, graphic layouts and documentation:** [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). You may share and adapt the material for any purpose, **provided you credit the author**, link to the licence and state any changes. Which parts are covered, and how to credit them, is set out in [`LICENSE-CC-BY-4.0.md`](LICENSE-CC-BY-4.0.md).
- **Source code (HTML / JavaScript):** [MIT License](https://opensource.org/license/mit), with the full text in [`LICENSE`](LICENSE). You may use, copy, modify and integrate the code, **provided the copyright notice with the author's name is kept**.

## How to cite

Anyone who uses the method, the graphic layouts or the code in research, prototypes or publications **must credit the author**:

> **Berretti, R. (2026).** *A variable geometry for an intuitive, readable and faithful representation of the log files of complex systems: drones, ships, submarines, spacecraft.* Preprint, version 1.0. Zenodo. DOI: [10.5281/zenodo.25022357](https://doi.org/10.5281/zenodo.25022357) · Italian version: DOI [10.5281/zenodo.25013413](https://doi.org/10.5281/zenodo.25013413) · ORCID: [0009-0008-3313-1951](https://orcid.org/0009-0008-3313-1951)
>
> Demo and code: https://rodolfoberretti-hub.github.io/log-grafici-cerchi/ · https://github.com/rodolfoberretti-hub/log-grafici-cerchi

## Authorship

The method and the ideas are Rodolfo Berretti's:

- the grid;
- the B0, B1 and B2 thresholds;
- the circle cells, following the principle "better to see than to search";
- the parameter names in the cells, with the functional areas written vertically;
- the time and value at the point of no return;
- the graphic log file;
- the log file optimized to travel, always accompanied by the table of values.

The graphic design, code and calculations were developed with the assistance of Claude (Anthropic), and then verified.
