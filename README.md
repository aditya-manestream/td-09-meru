# TD-09 · Meru Tower, offices and retail on MG Road, Bengaluru

Manestream library site, **Teardown remix** track. A leasing page for Meru Tower, a 22-storey office and
retail building on MG Road in Bengaluru, two minutes from Trinity Metro. The building does not exist: every
name, figure, suite size, address and contact on the page is invented sample content, and the tour form
sends nothing.

**Built from:** the 360 Lexington teardown study (`reverse-engineered/360lex/`). Every section and every
move is unchanged: the header that hides on the way down and turns dark over dark sections, the hero lines
and rule, the fanned photo cards, the big sentence whose inline photos grow as their word is reached, the
three cards stacking while pinned, the photo carousels with their count, the drawn street map with list and
pins, the feature rows with drifting photos, the floating gallery, the tour form with floating labels and
the giant footer mark. Only the dress changed: palette, type, copy, names, numbers and meta.

## What changed

| | Teardown study | TD-09 Meru Tower |
| --- | --- | --- |
| Dark sections | near black `#121315` | deep garden green `#14221A` |
| Card 02 | dark brown `#2A2320` | laterite `#6E3A26` |
| Card 03 | navy `#1A2440` | garden green `#1E4632` |
| Light grey | `#F4F4F4` | warm stone `#F2F0EA` |
| Type | Hanken Grotesk | Outfit |
| Logo square | the original's name | ME / RU |
| Place | a real Midtown tower | a made-up tower on MG Road, Bengaluru |
| Hero line | about difference makers | "Made For People Who Build" |
| Figures | the original's square feet | 22 storeys, 7,500+ sq ft amenity floor, suites from 6,200 to 10,800 sq ft |
| Map | the original's station, park, library and real restaurants | Trinity Metro, Cubbon Park, Ulsoor Lake, Church Street, and generic places (breakfast darshini, filter coffee bar, rooftop brewpub, thali house) |
| Transit list | subway, rail and bus lines | Purple Line at Trinity, Green Line via Majestic, city buses |
| Tour form | consent small print, ZIP | "This is a demo site. Nothing you type here is sent or stored", PIN code |
| Contacts | placeholders | demo phone +91 98200 12345, example.com addresses |
| Footer mark | the original's name | MERU |

## Run it

```
python3 -m http.server 8080
```

`npm install && npm run build` writes `dist/` with GSAP, ScrollTrigger, SplitText, Lenis and the font copied
from npm. The local `vendor/` and `fonts/` folders hold the same files, so the page also runs without a build.

## Photos

Every photo slot shows a colour stand-in until a file is dropped into `images/`. The list is in `IMAGES.md`.

## Checks

- jsdom smoke test: 9 ScrollTriggers like the study, no script errors; reduced motion gives 0 and no errors.
- No study names left in the public HTML, CSS or JS.
- `noindex` stays on while the site is a demo.

Status: waiting-asset (photos).
