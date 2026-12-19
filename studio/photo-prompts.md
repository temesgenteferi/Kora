# KORA: photo direction and prompts

Status: **in use**: the user generated a set from these prompts (2026-12-18), saved in `assets/generated/` and cropped into `web/public/img/`

## How the images in `assets/Img/` are used

They are **direction, not assets.** Most come from stock libraries or social posts (09 is a stock comp, 05 is a social screenshot, 03 carries a watermark), so they can't be published, and editing a real person's face into someone else isn't something to put on a law firm's site: the person didn't agree to it, and the photo still belongs to its photographer.

So each prompt below asks for a **new photograph** with the same composition, light and mood, set in Addis Ababa (or Johannesburg for 10), with new people. Attach the matching reference image when you run the prompt; its first line tells the model to use it only as a guide.

**People presented as KORA** (partners in the Team section, images 05, 06, 07) must be real KORA people, photographed for real. AI portraits presented as partners would be invented credentials (brand rule 2). The prompts for those three are fine for a layout stand-in during design; for launch they become the shoot brief at the end of this file.

## The look (from the ten references)

- Natural light only: window light or low sun, warm and soft, with hard architectural shadows.
- Observed, not posed: people mid-conversation or walking, rarely looking at the camera.
- Depth: something soft in the foreground (a shoulder, glass, a railing) framing a sharp subject.
- Calm, modern architecture: plaster, stone, wood, glass, clean lines.
- Colour: warm neutrals (paper, sand, stone, walnut), deep green and charcoal clothing, no saturated colour. It sits on KORA's palette without grading tricks.
- Restraint: one subject, lots of space, no props that date the image, no logos, no text.

## People: describe them well

Ethiopian professionals in Addis Ababa today: a range of ages (30s to 60s), women and men, contemporary business clothing (tailored jackets, knitwear, open-collar shirts; a netela scarf only where it is natural, not as a costume). Avoid stereotypes, poverty imagery or "safari" scenery. For Johannesburg, a mix of South African professionals.

## How to run a prompt

1. Attach the reference image named in the heading.
2. Paste the whole prompt block (each one is complete; the style is already inside).
3. Ask for the largest size in the orientation given. I crop to the slot and set focal points for phone and desktop.
4. Change the details freely (age, clothing, setting); keep the light, framing and the last line.

---

## One prompt per photo

### 01 → P2 · How we work · generate landscape (crop 16:7)
Reference: a man in a meeting seen past a blurred shoulder, warm wood panel on the left, bright window behind.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with new people; do not copy the person in it.

A boardroom in a modern office in Addis Ababa. Seen past the large, out-of-focus shoulder and profile of a person in the right foreground, an Ethiopian man in his late 40s sits at a walnut table, listening closely, slightly turned, looking off camera to the left. He wears a charcoal textured blazer over an open-collar white shirt and thin-framed glasses. On the table: a printed document, a pen, a glass of water. Behind him, a tall window with a sheer white curtain glows with soft daylight; a dark walnut wall panel fills the left of the frame with warm amber tones. Shallow depth of field, focus on his eyes, warm foreground blur framing him from both sides.

Editorial documentary photograph, real camera, 50mm lens, natural window light only, warm palette of walnut, amber, off-white and charcoal, soft film grain, realistic skin texture, candid and unposed, calm and attentive mood. Landscape frame with the subject in the centre third and space on both sides. No logos, no text, no watermark.
```

### 02 → P1 · Home hero · generate landscape (crop 16:9)
Reference: a lone figure seen from above, crossing a band of sunlight between a curved white facade and deep shadow.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with a new person and a new place.

High-angle view from an upper walkway onto the street in front of a modern office building in Bole, Addis Ababa. Late-afternoon sun cuts a sharp diagonal band of light across pale stone paving; above it, a curved white-panelled facade with thin dark joints; the rest of the frame falls into deep, warm shadow. One Ethiopian professional in a dark tailored suit walks through the band of light mid-stride, carrying a leather document folder, small in the frame, a long shadow trailing behind. A soft, out-of-focus concrete railing crosses the bottom edge of the frame.

Editorial street photograph, real camera, 85mm lens, hard natural sunlight, high contrast, warm palette of stone, sand, off-white and near-black, soft film grain, candid, quiet and purposeful mood. Wide landscape frame with generous calm space in the upper half for a headline. No logos, no text, no signage, no watermark.
```

### 03 → spare for P6 · Insight · generate landscape (crop 21:9)
Reference: a long dark corridor lit by a ribbed skylight, a small silhouette at the bright end.

```text
Use the attached image only as a guide for light and mood. Create a new, original photograph of a new place.

A long, calm corridor inside a new commercial building in Addis Ababa. A narrow skylight of closely spaced slats runs the length of the ceiling, throwing warm stripes of light down the left wall. Walnut-panelled doors and small brass wall lights line the right side. At the far end, a tall frosted-glass doorway glows softly, and one small figure, an Ethiopian professional in a long dark coat, walks across it in silhouette. Deep warm shadows, polished stone floor catching faint reflections.

Architectural photograph, real camera, 35mm lens, natural skylight and low warm practical lights, warm palette of amber, walnut and deep brown-black, soft film grain, still and contemplative mood. Wide landscape frame with the brightest area on the right third and a dark, quiet area at the bottom left where text can sit. No logos, no text, no watermark.
```

### 05 → P3 · Team · generate portrait (crop 4:5) · stand-in only
Reference: a man leaning on an atrium railing, pale walls, wood floor, a dark green overhang.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with a new person; do not copy the person in it.

An Ethiopian man in his 50s stands on the walkway of a quiet office atrium in Addis Ababa, hands resting lightly on a wooden handrail with thin black metal balusters, looking calmly past the camera to the left. He wears a dark tailored blazer, a white open-collar shirt and dark trousers. Behind him, smooth off-white walls, a warm oak floor, a tall window on the left showing the building opposite, and a deep green architectural overhang at the top right. Soft, even daylight from the left.

Editorial environmental portrait, real camera, 50mm lens, natural light only, warm neutral palette of off-white, oak, deep green and charcoal, soft film grain, realistic skin texture, relaxed and confident posture, not posed for a catalogue. Portrait frame with the subject centred and the handrail crossing the lower third. No logos, no text, no watermark.
```

### 06 → P4 · Team · generate portrait (crop 4:5) · stand-in only
Reference: a man with arms crossed by a large window, pale plaster wall outside, side light.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with a new person; do not copy the person in it.

An Ethiopian woman in her early 40s stands beside a tall floor-to-ceiling window in a bright, minimal office in Addis Ababa, arms loosely crossed, looking directly into the camera with a calm, assured expression. Short natural hair, small gold earrings, a fine-knit burgundy sweater over a white top, dark tailored trousers. Through the window, a softly lit pale stone wall of the building opposite. Strong soft side light from the window on her left; white window frame and pale walls on the right.

Editorial environmental portrait, real camera, 50mm lens, natural window light only, warm neutral palette of off-white, stone and deep burgundy, soft film grain, realistic skin texture, quiet authority. Portrait frame with the subject at the left third, head in the upper third. No logos, no text, no watermark.
```

### 07 → P5 · Team · generate portrait (crop 4:5) · stand-in only
Reference: a man seated in a leather chair at a meeting table, smiling slightly, bright window behind, laptop and foreground blur.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with a new person; do not copy the person in it.

An Ethiopian man in his late 30s sits in a black leather chair at a walnut meeting table in a modern Addis Ababa office, turned to the left in three-quarter profile, listening with a slight, easy smile. Close-cropped hair and a short trimmed beard, a crisp white shirt with the sleeves neatly rolled, a simple steel watch. On the table: an open laptop, a phone and printed notes. Behind him, a large window with a light sheer blind diffusing bright daylight, a green plant at the right edge. Soft out-of-focus shapes of colleagues in the foreground at both lower corners.

Editorial documentary photograph, real camera, 85mm lens, natural window light only, warm palette of walnut, off-white, soft cream and charcoal, gentle film grain, realistic skin texture, candid, warm and attentive mood. Portrait frame with the subject in the centre and the table along the lower third. No logos, no text, no watermark.
```

### 08 → spare (alternative hero, or a future About page) · generate portrait or landscape
Reference: three people in dark suits seen from directly above, long shadows from window mullions across a pale floor.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with new people.

Seen from directly above, three Ethiopian professionals walk side by side across the pale stone floor of a modern office lobby in Addis Ababa: two men and one woman, all in dark tailored suits, mid-stride, heads slightly turned towards each other in conversation. Low morning sun pours through tall windows, laying long diagonal shadows of the window frames and of the three people across the floor. A dark stone column edge at the top left.

Editorial architectural photograph, real camera, 35mm lens, hard natural sunlight, high contrast, warm palette of cream stone, sand and near-black, soft film grain, purposeful and unified mood. Frame with the three figures in the upper half and their shadows stretching into the lower half. No logos, no text, no watermark.
```

### 09 → P7 · Offices: Addis Ababa · generate landscape (crop 3:2)
Reference: two colleagues walking and talking past a colonnade of stone columns in low sun.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with new people and a new place.

A covered colonnade of tall, pale travertine columns beside a modern office building in Bole, Addis Ababa, low late-afternoon sun throwing long column shadows across the paved walkway. Two Ethiopian colleagues walk together from right to left, mid-conversation: a man in his 40s in a charcoal suit glancing towards his colleague, and a woman in her 30s in a tailored grey trouser suit, each holding a takeaway coffee. A glimpse of the street and a modern building at the far end of the colonnade, softly out of focus.

Editorial documentary photograph, real camera, 50mm lens, natural low sun only, warm palette of travertine, sand, charcoal and soft grey, soft film grain, realistic skin texture, candid and relaxed. Landscape frame with the pair in the centre and columns framing both sides. No logos, no text, no signage, no watermark.
```

### 10 → P8 · Offices: Johannesburg · generate landscape (crop 3:2)
Reference: two colleagues reviewing a tablet by a window, an older colleague seated in soft focus behind.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with new people.

A bright office in Sandton, Johannesburg, with tall windows looking over soft, out-of-focus city towers. A South African woman in her 30s, in a charcoal fine-knit top, stands reviewing a document on a tablet, her colleague in the right foreground seen from behind and in soft focus, wearing a rust-coloured shirt. In the background on the left, an older colleague with grey hair and a dark blazer sits reading by the window, softly out of focus. A warm wooden sill and a tall green plant between them.

Editorial documentary photograph, real camera, 50mm lens, natural window light only, warm palette of off-white, warm wood, charcoal and muted rust, soft film grain, realistic skin texture, focused and collaborative mood. Landscape frame with the main subject in the centre, sharp, everything else soft. No logos, no text, no watermark.
```

### 11 → P6 · Insight · generate landscape (crop 21:9)
Reference: a woman seen through glass partitions in a dim office, cool city light behind, warm dark foreground.

```text
Use the attached image only as a guide for composition, light and mood. Create a new, original photograph with a new person; do not copy the person in it.

Evening in a glass-walled office in Addis Ababa. Seen through a gap between soft, out-of-focus dark wooden shelves in the foreground, an Ethiopian woman in her 30s stands still in a corridor of glass partitions, looking towards the camera, thoughtful. She wears a black high-neck sweater; shoulder-length natural hair. Reflections of colleagues ripple faintly in the glass on the left; behind her, the cool blue dusk light of the city through tall windows and a dark green plant. Warm, dim interior light in the foreground against the cool background.

Cinematic editorial photograph, real camera, 85mm lens, available light only, palette of deep brown-black, warm amber and muted dusk blue, soft film grain, realistic skin texture, quiet and contemplative. Very wide landscape frame with the subject just left of centre and a dark, calm area at the bottom left where text can sit. No logos, no text, no watermark.
```

---

### A1 → About · closing CTA card · generate landscape (crop 1:1 on desktop, 16:9 on tablet, 4:3 on phone)
No reference image: this one is new. It sits on the right half of the About page's closing card, with the words on warm black to its left, so keep the subject in the centre-right and the left edge calm and dark.

```text
Create an original photograph.

Morning in a quiet corner office high above Bole, Addis Ababa. A long walnut table runs along a floor-to-ceiling window; soft low sun comes in from the right and lays warm light across the table and one side of the person's face. One Ethiopian lawyer in their 40s, in a charcoal knit jacket over an open-collar shirt, sits side-on at the table, reading a single printed page held in both hands, calm and focused, not looking at the camera. On the table: a closed leather folder, a pen, a glass of water, nothing else. Beyond the glass, the city falls away soft and hazy, out of focus. The left third of the frame is in warm shadow: a plaster wall and the dark edge of a bookshelf, softly blurred in the foreground.

Editorial documentary photograph, real camera, 50mm lens at f/2, natural window light only, warm palette of walnut, sand, off-white, deep green and near-black, soft film grain, quiet and clear mood. Landscape frame, subject in the centre-right, generous shadow on the left. No logos, no text, no screens, no watermark.
```

## Team portraits for launch: shoot brief (P3–P5, real KORA people)

- Each partner alone, standing, in KORA's office or a calm modern building: by a tall window (06) or on an atrium walkway with a railing (05).
- Natural side light, subject at the centre or right third, body turned slightly, looking just past the camera or at it, relaxed.
- Clothing: dark tailored jacket or knitwear, white or neutral shirt, no loud patterns.
- Same location, light and framing for every partner so the slider reads as one series.
- Deliver 4:5 portrait crops at 2400px tall, plus one wide (3:2) per person in case of layout changes.

## Better options, best first

1. **A one-day shoot in Addis Ababa** with a local editorial photographer: team portraits (P3–P5), the office (P7), a meeting (P2) and one architecture frame (P1). Gives real people, real places and no rights questions, and the brief above is ready to hand over. Add a half day in Johannesburg for P8 if possible.
2. **Licensed stock of Addis Ababa** (architecture, streets, offices) for P1, P6, P7: check the licence covers commercial web use and keep the receipt.
3. **AI generation** for atmosphere slots (P1, P2, P6, and P7/P8 if needed), from the prompts above. Label them internally as generated; don't present any generated person as KORA staff or a client.

Whichever route: put the files in one folder and tell me where; I'll crop, set focal points per breakpoint, export WebP and remove the stand-ins.

## Team CTA (`/img/team-cta.webp`), needed 2026-12-19

**Done 2026-12-19:** generated photo in place (`assets/generated/13-team-partner-listening.webp`, 1536x1024, focus 64% 45%).

Stand-in today: the boardroom photo from Home's approach section, so the Team page's closing card repeats a photo. Replace with:

> Editorial photograph, warm late-afternoon light through tall windows, an Ethiopian woman partner in a dark tailored suit sitting at the end of a long wooden meeting table, leaning slightly forward and listening to someone just out of frame, a closed notebook and pen in front of her, shallow depth of field, calm and attentive, warm wood and off-white walls, muted natural colours, landscape 3:2, space on the right third for the subject, no text, no logos.

## Offices CTA (`/img/offices-cta.webp`), needed 2026-12-19

**Done 2026-12-19:** generated photo in place (`assets/generated/12-offices-reception-greeting.webp`, 1254 square, focus 38% 50%).

Stand-in: a square crop of 08 (three walking overhead), which also appears as a Practice tile. Replace with its own photo.

Prompt: A warm, editorial photograph of a reception area in a modern African law office at late afternoon. A receptionist's stone desk in the foreground, out of focus; behind it, a lawyer in a dark suit greets a client at the door, hands about to meet. Warm wood panelling, sunlight in long stripes across a pale stone floor, a city just visible through tall windows. Quiet, unposed, documentary feel. Muted warm palette of wood, stone and warm black. No text, no logos. Square composition with the greeting slightly left of centre.
