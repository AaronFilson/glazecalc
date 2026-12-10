---
title: Clay bodies, vitrification, and glaze fit
lead: How clay shrinkage, water absorption, quartz inversion, and dark-clay chemistry govern whether a mug weeps, a lid fits, or a glaze crazes or shivers.
---

## Why clay and glaze are one system {#one-system}

> [!NOTE]
> Always test your own clay bag, firing schedule, and glaze batch before putting tableware into use. Published manufacturer technical data sheets (TDS) are typical values from test runs, and natural clays vary from batch to batch.

A finished pot is not a glaze sitting passively on a brick. During firing, molten glaze dissolves silica and alumina from the clay body, forming an **interface layer**. During cooling, the glaze solidifies and shrinks alongside the body—while free crystalline silica (quartz) in the clay undergoes sharp volume contractions. When you change clay bodies, you often change how a glaze fits, melts, and colors, even if the glaze recipe is identical.

## Shrinkage, drying, and lid sizing {#shrinkage-and-sizing}

Clay shrinks twice: first as water leaves between particles (**drying shrinkage**), and again as fluxes melt and pull particles together in the kiln (**firing shrinkage**). **Total shrinkage** is the straight percentage change from wet to fired:

- **Wet size from desired fired size:** `wet = fired / (1 - totalShrinkage / 100)`
- **Fired size from measured wet size:** `fired = wet * (1 - totalShrinkage / 100)`

Notice the common trap: adding 12% to a 10 cm target gives 11.2 cm, which after 12% shrinkage fires to **9.86 cm**—too small. Dividing by `1 - 0.12 = 0.88` gives **11.36 cm**, which fires to the true **10.00 cm** target.

For **lidded jars and teapots**, measure the gallery inside diameter and add a small fired clearance (commonly 2–3 mm) so glaze does not fuse the lid or make it bind. Use the [Clay Shrinkage & Lid Sizing Calculator](/shrinkage) to compute wet throwing dimensions, or measure your own clay with a 100 mm test bar in the [Vitrification & Absorption Calculator](/vitrification).

### Measuring your own shrinkage bar (SHAB)

A manufacturer's total shrinkage number assumes a specific water content, forming method, and cone. Throwing stretches clay particles along the wheel direction; extruded or cast ware can shrink differently along height versus width. To measure your own studio shrinkage:

1. Roll a uniform bar and stamp two crisp marks exactly **100 mm** apart while leather-hard or plastic.
2. Measure between the marks once bone dry (`drying shrinkage = (wet - dry) / wet * 100`).
3. Measure again after firing (`total shrinkage = (wet - fired) / wet * 100`).

## Vitrification, absorption, and weeping mugs {#vitrification}

**Vitrification** is the degree to which glass fills the pores of a clay body at peak heatwork. The simplest practical measure of vitrification is **water absorption**—the percentage weight gain when a fired, unglazed clay bar is boiled in water (ASTM C373 style) or soaked after cooling.

Table: Typical water absorption windows by body class
Label: Typical water absorption by clay class

| Body class        | Typical water absorption | Practical meaning for functional ware                   |
| ----------------- | -----------------------: | ------------------------------------------------------- |
| Porcelain         |                   0–0.5% | Fully vitrified, dense, translucent when thin           |
| Stoneware         |                 0.5–2.5% | Vitrified; under ~2% is standard for daily mugs         |
| White earthenware |                    8–15% | Porous; depends entirely on an intact, craze-free glaze |
| Terra cotta       |                    6–15% | Porous; planters and low-fire ware                      |

### The Cone 5–10 clay trap

Many commercial stoneware bodies are marketed as **"Cone 5–10"** or **"mid-to-high fire"**, yet only publish absorption at Cone 10 (for example, 1.0% at Cone 10). Fired to Cone 6, the same body can sit at **4–6% absorption**. A mug made from an under-vitrified clay can **weep** moisture through its unglazed foot, stain dishwashers, grow mold inside hairline crazes, or crack from thermal shock in the microwave.

Before trusting any clay for functional food or drinkware at your cone, run a **2-weight boil check** on an unglazed fired bar or ring:

1. Weigh the dry fired piece (`firedWeight`).
2. Submerge it in boiling water for 2 hours (or boil 1 hour and cool in the water overnight), blot surface water with a damp towel, and weigh again (`soakedWeight`).
3. Calculate `absorption % = ((soakedWeight - firedWeight) / firedWeight) * 100`.

You can run both the quick 2-weight boil check and full ASTM C373 apparent porosity and bulk density math on the [Vitrification & Absorption Calculator](/vitrification), and compare published figures across commercial bodies in the [Standard Clays Directory](/clays).

## Glaze fit, quartz inversion, and thermal expansion {#glaze-fit}

**Glaze fit** describes the mechanical stress between the cooled glaze layer and the clay body:

- **Crazing (glaze in tension):** The glaze shrank _more_ than the clay during cooling and pulled itself into a network of cracks. Immediate crazing happens in the kiln; **delayed crazing** can appear weeks or months later—especially on porous bodies that slowly expand as they absorb moisture from the air or dishwashing.
- **Shivering (glaze in compression):** The clay shrank _more_ than the glaze during cooling, forcing the glaze to buckle and flake off sharp rims, handles, and edges. Shivering is a serious food-safety hazard because razor-sharp glass slivers can detach into food.
- **Compression (healthy fit):** A slight compressive squeeze on the glaze strengthens the pot and resists crazing without pushing into shivering.

### Why you cannot just subtract glaze COE from clay WAK

Clay datasheets in Europe and parts of Asia often publish a **WAK** (thermal expansion coefficient, typically `×10⁻⁶ / °C` over 20–400 °C or 20–500 °C), and glaze calculators compute an additive glaze COE from oxide factors. It is tempting to subtract the two numbers and declare a glaze "fits". **Do not rely on that subtraction alone.**

- Additive oxide COE formulas (Appen, English & Turner) are approximations calibrated for simple clear glasses, not crystalline mattes, high-boron glazes, or high-lithium glazes.
- Clay bodies contain free crystalline **quartz**, which undergoes a sharp, reversible **alpha-to-beta quartz inversion** at 573 °C (1063 °F), plus cristobalite inversion around 220 °C if silica converts during firing. That step-change compression squeeze does not show up cleanly in a 20–400 °C WAK number.
- Firing speed, glaze thickness, and body-glaze interface dissolution all shift the real stress state.

### Reliable ways to test glaze fit

1. **Boiling-Water-to-Ice-Water (BWIW) thermal shock test:** Immerse a glazed test piece in boiling water for 5–10 minutes, then plunge it straight into ice water. Repeat for several cycles and rub ink or strong tea over the surface to reveal hairline crazing.
2. **Ice-Water-to-Boiling-Water (IWCT) / autoclave test:** Alternate cold and hot cycles (or steam pressure) to catch delayed crazing earlier.
3. **Empirical benchmarking on your own clay:** Once you have tested 3–4 glazes on a specific clay body at your cone, Glazecalc compares any new glaze's calculated expansion against your own **passed**, **crazed**, and **shivered** benchmarks on that same clay—while explicitly flagging matte, high-boron, and lithium glazes where calculated COE is less predictive.

## Dark iron and manganese clays {#dark-clays}

Dark brown, speckled, and black clay bodies owe their color to higher levels of **iron oxide (Fe₂O₃)**, **granular ilmenite**, or **manganese dioxide (MnO₂)**. They look dramatic, but they demand extra care in firing and glazing:

- **Off-gassing and pinholing:** Carbon, sulfur, and iron/manganese reductions release gas late in the firing. Bisque-fire slowly through 700–950 °C with good kiln ventilation (peeps open or downdraft vent running) to burn out organics thoroughly before glazing.
- **Bloating and over-firing:** High-iron clays have a narrower vitrification window. Firing just half a cone hot—or holding too long at peak—can trap gas bubbles inside a softening body, causing permanent surface blisters (**bloating**).
- **Glaze color shift and bubbles:** Iron and manganese bleed across the body-glaze interface into light glazes, tinting clears warm amber or brown and sometimes turning white tin/zircon glazes speckled or bubbly. Always test glazes directly on your dark clay before committing a full kiln load.

## Tracking clays in Glazecalc {#tracking-clays}

You do not need a raw-material batch recipe to use Glazecalc's clay tools:

- Browse published technical data in the [Standard Clays Directory](/clays) or compare raw clay minerals side by side in [Compare Materials](/materials/compare).
- Start from a standard commercial body or add your own studio/reclaim clay by name alone, log SHAB test bars and boil checks, and link tested glazes directly to the clay body they were fired on.
- If you formulate your own clay bodies, casting slips, or engobes from raw materials, expand the optional recipe and slip water controls to calculate oxide chemistry, plastic/non-plastic balance, and specific gravity targets.

## Sources {#sources}

- [ASTM C373-18: Standard Test Methods for Determination of Water Absorption and Associated Properties of Fired Ceramic Whiteware Products](https://www.astm.org/c0373-18.html)
- [Orton Ceramic Foundation: Pyrometric Cones and Heatwork Reference](https://www.ortonceramic.com/pyrometric-cones)
- [Digitalfire Reference: SHAB Test (Shrinkage and Absorption Test Bar Method)](https://digitalfire.com/test/shab)
- [Digitalfire Reference: BWIW Thermal Shock Glaze Fit Test](https://digitalfire.com/test/bwiw)
- [Digitalfire Reference: IWCT Ice Water Crazing Test](https://digitalfire.com/test/iwct)
- [Digitalfire Reference: Clay Body Vitrification and Water Absorption](https://digitalfire.com/glossary/vitrification)
- [Digitalfire Reference: Quartz Inversion and Glaze Compression](https://digitalfire.com/glossary/quartz+inversion)
- [Plainsman Clays: Technical Data and Clay Body Firing Guides](https://plainsmanclays.com/)
- [Laguna Clay Company: Clay Body Technical Data Sheets](https://www.lagunaclay.com/clays)
- [Standard Ceramic Supply: Clay Body Specifications and Firing Ranges](https://www.standardceramic.com/clay-bodies)
