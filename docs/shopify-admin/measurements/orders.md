# Orders and drafts · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Orders

Start with a time slice, then work on an ordered list. Inspect independent filters and multi-selection.

```text
1440 h1        264,16
     table     236,189 1180×1549
     surfaces  330,65 209×51 r20 · 555,65 209×51 r20 · 780,65 209×51 r20 · 1005,65 209×51 r20 · 1230,65 209×51 r20
     heights   button 28/32/20 · checkbox 16
     svg       16×16 · 12×12 · 11×11

820  h1        264,16
     table     236,189 560×1549
     surfaces  330,65 209×51 r20 · 555,65 209×51 r20 · 780,65 209×51 r20
     heights   button 28/32/20 · checkbox 16
     svg       16×16 · 12×12 · 11×11

390  h1        44,12
     table     16,325 359×1549
     surfaces  24,166 209×51 r20 · 249,166 209×51 r20 · 16,269 359×44 r9999 s
     heights   button 28/20 · checkbox 16
     svg       16×16 · 12×12 · 11×11
```

## Draft orders

Reopen incomplete work. Compare the direct jump to rows with the Orders summary above rows.

```text
1440 h1        264,16
     table     236,105 1180×415
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        264,16
     table     236,105 560×415
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        44,12
     table     16,109 370×415
     surfaces  16,53 370×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Shipping labels

Explain how to get the first label. Sampled with a centered introductory panel.

```text
1440 h1        264,16
     h2        391,191
     surfaces  359,89 934×471 r20 s
     heights   button 28
     svg       16×16

820  h1        264,16
     h2        284,121
     surfaces  252,89 528×564 r20 s
     heights   button 28
     svg       16×16

390  h1        44,12
     h2        48,365
     surfaces  32,85 327×640 r20 s
     heights   button 28
     svg       16×16
```

## Abandoned checkouts

A shallow information group separates page actions from the recovery list.

```text
1440 h1        264,16
     h2        278,73
     table     236,193 1180×64
     surfaces  236,57 1180×72 r20
     heights   button 28/24/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11

820  h1        264,16
     h2        278,73
     table     236,253 560×64
     surfaces  236,57 560×132 r20
     heights   button 28/24/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11

390  h1        44,12
     h2        58,113
     table     16,341 370×64
     surfaces  16,97 370×172 r20 · 16,285 370×44 r9999 s
     heights   button 28/24/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11
```

## Create order

Compose contact, lines, totals and market context. The first task changes with available width.

```text
1440 h1        357,24 · 276,64
     h2        1084,64 · 1084,167 · 1084,228 · 1084,385 · 276,128 · 276,260
     aside     1084,58 280×422
     surfaces  276,165 760×60 r20 · 276,297 760×220 r20 s
     heights   button 32/28/24/20 · combobox 30 · select 30
     svg       16×16

820  h1        357,24 · 252,64
     h2        252,551 · 252,654 · 252,715 · 252,872 · 252,128 · 252,260
     aside     252,545 516×422
     surfaces  252,165 516×60 r20 · 252,297 516×238 r20 s
     heights   button 32/28/24/20 · combobox 30 · select 30
     svg       16×16

390  h1        32,60
     h2        32,832 · 32,993 · 32,1054 · 48,121 · 32,238 · 32,406
     aside     32,822 315×327
     surfaces  32,105 315×98 r20 s · 32,275 315×96 r20 s · 32,443 315×369 r20 s
     heights   button 28/32/20 · combobox 30 · select 30
     svg       16×16
```

## Order detail

Inspect an existing transaction. Keep actions on one fulfillment separate from order-wide actions.

```text
1440 h1        362,24 · 276,64
     h2        1084,67 · 1084,173 · 1084,234 · 1084,295 · 1084,408 · 1084,573 · 276,697 · 318,147
     h3        344,899 · 340,330
     aside     1084,58 280×639
     surfaces  276,734 760×121 r20 s · 276,738 760×117 r12 · 276,738 760×64 r12 · 276,131 760×52 r20 · 276,255 760×122 r20 s · 276,449 760×213 r20 s · 292,594 728×52 r20
     heights   button 28/32 · input 21 · combobox 30
     svg       16×16 · 12×12

820  h1        362,24 · 252,64
     h2        252,701 · 252,807 · 252,868 · 252,929 · 252,1042 · 252,1187 · 252,1314 · 294,147
     h3        320,1516 · 316,350
     aside     252,692 516×619
     surfaces  252,1351 516×121 r20 s · 252,1355 516×117 r12 · 252,1355 516×64 r12 · 252,131 516×72 r20 · 252,275 516×122 r20 s · 252,469 516×213 r20 s · 268,614 484×52 r20
     heights   button 28/32 · input 21 · combobox 30
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,932 · 32,1038 · 32,1099 · 32,1160 · 32,1273 · 32,1438 · 48,1562 · 74,143
     h3        88,1678 · 96,397
     aside     32,923 315×639
     surfaces  32,1546 315×348 r20 s · 48,1614 283×64 r12 · 32,127 315×92 r20 · 32,291 315×181 r20 s · 32,584 315×289 r20 s · 48,785 283×72 r20
     heights   button 28/32/18 · input 21 · combobox 30
     svg       16×16 · 12×12
```

## Saved draft

Reopen a composition with its own identity and actions. Compare with the blank composer.

```text
1440 h1        357,24 · 276,64
     h2        1084,67 · 1084,217 · 1084,278 · 1084,447 · 1084,604 · 276,649 · 276,150 · 276,361
     h3        344,851 · 340,203 · 340,269
     aside     1084,58 280×670
     surfaces  276,686 760×121 r20 s · 276,690 760×117 r12 · 276,690 760×64 r12 · 276,187 760×139 r20 s · 276,398 760×216 r20 s
     heights   button 28/20 · input 21/20/16 · combobox 30 · select 30
     svg       16×16 · 12×12

820  h1        357,24 · 252,64
     h2        252,685 · 252,835 · 252,896 · 252,1065 · 252,1222 · 252,1349 · 252,150 · 252,395
     h3        320,1551 · 316,201 · 316,284
     aside     252,676 516×670
     surfaces  252,1386 516×121 r20 s · 252,1390 516×117 r12 · 252,1390 516×64 r12 · 252,187 516×173 r20 s · 252,432 516×234 r20 s
     heights   button 28/20 · input 21/20/16 · combobox 30 · select 30
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,1417 · 32,1578 · 32,1639 · 48,1763 · 48,146 · 32,294 · 32,498 · 32,975
     h3        88,1879 · 96,626 · 96,787
     aside     32,1407 315×356
     surfaces  32,1747 315×348 r20 s · 48,1815 283×64 r12 · 32,127 315×148 r20 s · 32,331 315×132 r20 s · 32,535 315×405 r20 s · 32,1012 315×345 r20 s
     heights   button 28/18 · input 21/20/16 · combobox 30 · select 30
     svg       16×16 · 12×12
```

## Abandoned checkout detail

Inspect recovery context before acting on one checkout.

```text
1440 h1        458,24 · 276,64
     h2        318,147 · 276,304
     h3        1084,68 · 1084,160 · 1084,252 · 1084,384 · 1084,456 · 357,374
     aside     1084,58 280×483
     surfaces  276,131 760×138 r20 · 276,341 760×307 r20 s · 292,357 728×74 r8 b1 · 276,664 760×132 r20 s
     heights   button 28/20 · input 20 · textarea 30
     svg       16×16

820  h1        458,24 · 252,64
     h2        294,147 · 252,304
     h3        252,848 · 252,940 · 252,1032 · 252,1164 · 252,1236 · 333,374
     aside     252,838 516×483
     surfaces  252,131 516×138 r20 · 252,341 516×339 r20 s · 268,357 484×74 r8 b1 · 252,696 516×132 r20 s
     heights   button 28/20 · input 20 · textarea 30
     svg       16×16

390  h1        32,60
     h2        74,143 · 32,320
     h3        32,1048 · 32,1140 · 32,1232 · 32,1364 · 32,1436 · 61,462
     aside     32,1038 315×483
     surfaces  32,127 315×158 r20 · 32,357 315×523 r20 s · 48,373 283×174 r8 b1 · 32,896 315×132 r20 s
     heights   button 28/20 · input 20 · textarea 30
     svg       16×16
```
