# Content and publishing · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Metaobjects

Summary links and a separate collection can describe different entities on one page.

```text
1440 h1        264,16
     h2        250,87 · 549,71 · 250,211 · 549,211 · 848,71
     table     236,369 1180×64
     surfaces  236,73 283×108 r20 s · 242,79 271×96 r14 · 535,57 283×108 r20 s · 541,63 271×96 r14 · 236,197 283×108 r20 s · 242,203 271×96 r14 · 535,197 283×108 r20 s · 541,203 271×96 r14
     heights   button 28/30
     svg       16×16 · 12×12

820  h1        264,16
     h2        250,87 · 538,71 · 250,211 · 538,211 · 250,335
     table     236,503 560×64
     surfaces  236,73 272×108 r20 s · 242,79 260×96 r14 · 524,57 272×108 r20 s · 530,63 260×96 r14 · 236,197 272×108 r20 s · 242,203 260×96 r14 · 524,197 272×108 r20 s · 530,203 260×96 r14
     heights   button 28/30
     svg       16×16 · 12×12

390  h1        44,12
     h2        30,83
     table     16,259 370×64
     surfaces  16,69 370×118 r20 s · 16,203 370×44 r9999 s
     heights   button 28/30
     svg       16×16 · 12×12
```

## Files

The table starts farther in than most indexes. Check the first column and local tools before matching gutters.

```text
1440 h1        344,16
     table     316,105 1100×912
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        264,16
     table     236,105 560×912
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        44,12
     table     16,109 359×912
     surfaces  16,53 359×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Menus

Open one named structure and edit its children there.

```text
1440 h1        264,16
     table     236,105 1180×130
     heights   button 28/30
     svg       16×16 · 12×12

820  h1        264,16
     table     236,105 560×130
     heights   button 28/30
     svg       16×16 · 12×12

390  h1        44,12
     table     16,109 370×130
     surfaces  16,53 370×44 r9999 s
     heights   button 28/30
     svg       16×16 · 12×12
```

## Blog posts

A first-use panel can coexist with a second heading and page-level actions.

```text
1440 h1        264,24 · 337,64
     h2        620,387
     surfaces  337,125 966×450 r20 s
     svg       16×16

820  h1        264,24 · 252,64
     h2        310,387
     surfaces  252,125 516×450 r20 s
     svg       16×16

390  h1        44,20 · 32,60
     h2        48,383
     surfaces  32,121 326×450 r20 s
     heights   button 28
     svg       16×16
```

## Metaobject entries

Find content instances rather than defining their schema.

```text
1440 h1        396,16
     table     236,105 1180×64
     heights   button 28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11

820  h1        396,16
     table     236,105 560×64
     heights   button 28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11

390  h1        56,12
     table     16,153 370×64
     surfaces  16,97 370×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11
```

## Menu detail

Order nested links. Keep item editing local to the parent structure.

```text
1440 h1        362,24 · 428,64
     h2        428,264
     surfaces  428,109 784×116 r20 s · 428,301 784×232 r20 s · 444,321 752×46 r8 b1 · 444,371 752×46 r8 b1 · 444,421 752×46 r8 b1 · 444,471 752×46 r8 b1
     heights   button 28/22/20/16/44 · input 30
     svg       16×16 · 12×12

820  h1        362,24 · 252,64
     h2        252,264
     surfaces  252,109 516×116 r20 s · 252,301 516×232 r20 s · 268,321 484×46 r8 b1 · 268,371 484×46 r8 b1 · 268,421 484×46 r8 b1 · 268,471 484×46 r8 b1
     heights   button 28/22/20/16/44 · input 30
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,256
     surfaces  32,105 326×116 r20 s · 32,293 326×232 r20 s · 48,313 294×46 r8 b1 · 48,363 294×46 r8 b1 · 48,413 294×46 r8 b1 · 48,463 294×46 r8 b1
     heights   button 28/22/20/16/44 · input 30
     svg       16×16 · 12×12
```

## File editor

Full-screen dialog over the library. One square asset was measured. Canvas bounds depend on its aspect ratio. The measured layer was outside the main region. Only the overlay and canvas are retained.

```text
1440 dialog    0,0 1440×900
     canvas    182,88 716×716

820  dialog    0,0 820×1180
     canvas    32,388 396×396

390  dialog    0,0 390×844
     canvas    0,69 390×390
```

## Create blog post

Long-form editing with distribution controls and discovery metadata.

```text
1440 h1        385,24 · 276,64
     h2        1084,68 · 1084,205 · 1084,394 · 276,460 · 276,584
     aside     1084,58 280×698
     iframe    292,259 728×150
     surfaces  1084,237 280×120 r12 b1 · 276,109 760×316 r20 s · 292,189 728×100 r8 · 292,223 728×186 r12 s · 292,409 728×109 b1 · 276,497 760×52 r20 s · 276,621 760×52 r20 s
     heights   button 28/32/20 · input 14/16/21/20 · combobox 30/32 · textarea 40
     svg       16×16

820  h1        385,24 · 252,64
     h2        252,713 · 252,850 · 252,1039 · 252,460 · 252,584
     aside     252,703 516×698
     iframe    268,259 484×150
     surfaces  252,882 516×120 r12 b1 · 252,109 516×316 r20 s · 268,189 484×100 r8 · 268,223 484×186 r12 s · 268,409 484×109 b1 · 252,497 516×52 r20 s · 252,621 516×72 r20 s
     heights   button 28/32/20 · input 14/16/21/20 · combobox 30/32 · textarea 40
     svg       16×16

390  h1        32,60
     h2        32,729 · 32,866 · 32,1055 · 32,456 · 32,600
     aside     32,719 315×698
     iframe    48,255 283×150
     surfaces  32,898 315×120 r12 b1 · 32,105 315×316 r20 s · 48,219 283×186 r12 s · 32,493 315×72 r20 s · 32,637 315×72 r20 s
     heights   button 28/32/24 · input 14/16/21/20 · combobox 30/32
     svg       16×16
```
