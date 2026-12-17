# Customers and companies · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Customers

A query area changes the population before the list. Preserve its definition while inspecting a member.

```text
1440 h1        264,16
     table     236,173 1180×1681
     surfaces  236,57 1180×52 r20
     heights   button 28 · checkbox 16 · textarea 40
     svg       11×11 · 16×16 · 12×12 · 24×24

820  h1        264,16
     table     236,173 560×1681
     surfaces  236,57 560×52 r20
     heights   button 28 · checkbox 16 · textarea 40
     svg       11×11 · 16×16 · 12×12 · 24×24

390  h1        44,12
     table     16,177 359×1681
     surfaces  16,53 359×52 r20 · 16,121 359×44 r9999 s
     heights   button 28/30 · checkbox 16 · textarea 40
     svg       11×11 · 16×16 · 12×12 · 24×24
```

## Segments

Rows describe reusable populations. Distinguish editing a definition from acting on its members.

```text
1440 h1        264,16
     table     236,105 1180×221
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        264,16
     table     236,105 560×221
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        44,12
     table     16,109 370×221
     surfaces  16,53 370×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Companies

Separate company identity from the people within it.

```text
1440 h1        264,16
     h2        278,73
     table     236,253 1180×97
     surfaces  236,57 1180×132 r20
     heights   button 24/28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11

820  h1        264,16
     h2        278,73
     table     236,273 560×97
     surfaces  236,57 560×152 r20
     heights   button 24/28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11

390  h1        44,12
     h2        58,69
     table     16,297 370×97
     surfaces  16,53 370×172 r20 · 16,241 370×44 r9999 s
     heights   button 24/28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11
```

## Customer detail

Put recent activity and identity in the context of one customer. Distinguish account actions from individual orders.

```text
1440 h1        387,24 · 276,64
     h2        1084,68 · 1084,411 · 1084,595 · 276,211 · 276,415 · 276,559
     h3        1084,158 · 1084,250 · 1084,322 · 344,761
     aside     1084,58 280×622
     surfaces  284,116 209×51 r20 · 509,116 209×51 r20 · 734,116 209×51 r20 · 959,116 209×51 r20 · 276,248 760×132 r20 s · 739,264 200×100 r8 · 276,452 760×72 r20 s · 276,596 760×121 r20 s
     heights   button 28/20/21/32 · input 21
     svg       16×16 · 12×12

820  h1        387,24 · 252,64
     h2        252,523 · 252,867 · 252,1050 · 252,1154 · 252,211 · 252,394
     h3        252,614 · 252,706 · 252,778 · 320,1356
     aside     252,513 516×622
     surfaces  260,116 209×51 r20 · 485,116 209×51 r20 · 710,116 209×51 r20 · 252,1191 516×121 r20 s · 252,1195 516×117 r12 · 252,1195 516×64 r12 · 252,248 516×111 r20 s · 252,431 516×72 r20 s
     heights   button 28/20/21/32 · input 21
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,612 · 32,955 · 32,1139 · 32,1240 · 32,207 · 32,483
     h3        32,702 · 32,794 · 32,866 · 72,1356
     aside     32,602 315×622
     surfaces  40,112 209×51 r20 · 265,112 209×51 r20 · 32,1240 315×316 r20 s · 32,1292 315×64 r12 · 32,244 315×204 r20 s · 48,332 200×100 r8 · 32,520 315×72 r20 s
     heights   button 28/20/21/32/16 · input 21
     svg       16×16 · 12×12
```

## Company detail

Inspect an organization and the nested locations and contacts it owns.

```text
1440 h1        390,24 · 276,64
     h2        1084,64 · 1084,288 · 1084,617 · 276,150 · 276,266
     h3        1084,118 · 1084,199 · 1084,320 · 1084,384 · 1084,448 · 1084,508
     table     286,339 740×108
     aside     1084,58 280×664
     surfaces  276,303 760×144 r20 s
     heights   button 28
     svg       16×16 · 12×12

820  h1        390,24 · 252,64
     h2        252,463 · 252,687 · 252,1016 · 252,150 · 252,266
     h3        252,517 · 252,598 · 252,719 · 252,783 · 252,847 · 252,907
     table     262,339 496×108
     aside     252,457 516×644
     surfaces  252,303 516×144 r20 s
     heights   button 28
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,522 · 32,746 · 32,1075 · 32,146 · 32,262
     h3        32,576 · 32,657 · 32,778 · 32,842 · 32,906 · 32,966
     table     42,343 295×108
     aside     32,516 315×664
     surfaces  32,299 315×167 r20 s
     heights   button 28/20
     svg       16×16 · 12×12
```

## Segment detail

Inspect a saved population with its definition and current results.

```text
1440 h1        382,16
     h2        248,268
     surfaces  236,57 1180×187 r20 s · 242,125 1168×99 r8 · 236,192 1180×52 r12
     heights   button 28/20 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

820  h1        382,16
     h2        248,268
     surfaces  236,57 560×187 r20 s · 242,125 548×135 r8 · 236,192 560×52 r12
     heights   button 28/20 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

390  h1        56,12
     h2        28,262
     surfaces  16,53 370×187 r20 s · 22,133 358×226 r8 · 16,188 370×52 r12
     heights   button 28/20/17 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24
```
