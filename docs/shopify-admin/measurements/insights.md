# Home and analytics · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Home

Choose a setup step or return to pending work. The launch state has its own composition.

```text
1440 h1        523,367
     h3        688,871
     surfaces  663,112 320×183 r20 s · 513,488 620×104 r26 · 673,716 300×344 r20 · 680,723 286×140 r13 · 720,765 206×187 r28
     heights   button 183/28/34/17/24 · textarea 60
     svg       16×16 · 11×11 · 12×12 · 22×22

820  h1        220,367
     h3        316,872
     surfaces  353,112 320×183 r20 s · 236,488 554×104 r26 · 300,716 426×338 r20 · 308,724 410×140 r12 · 410,766 206×187 r28
     heights   button 183/28/34/17/24 · textarea 60
     svg       16×16 · 11×11 · 12×12 · 22×22

390  h1        0,429
     h3        32,928
     surfaces  16,9 266×48 r9999 · 16,159 347×198 r20 s · 16,566 347×104 r26 · 16,772 347×296 r20 · 24,780 331×140 r12 · 87,822 206×187 r28
     heights   button 48/44/198/28/32/17/24 · textarea 60
     svg       16×16 · 20×20 · 15×12 · 11×11
```

## Analytics

Scan a panel grid. Each result owns its visualization and secondary actions.

```text
1440 h1        264,16
     table     252,1872 747×373
     grid      252,316 747×226 · 252,1118 345×226 · 653,717 345×226 · 653,1118 345×226
     surfaces  236,106 277×91 r20 · 537,106 277×91 r20 · 838,106 277×91 r20 · 1139,106 277×91 r20 · 236,221 779×377 r20 · 1039,221 377×377 r20 · 236,1023 377×377 r20 · 236,622 377×377 r20
     heights   button 28/20/26
     svg       16×16 · 11×16 · 28×14 · 6×6

820  h1        264,16
     table     252,1872 333×373
     grid      252,316 333×226 · 252,1118 139×226 · 447,717 139×226 · 447,1118 139×226
     surfaces  236,221 365×377 r20 · 236,2686 365×377 r20 · 236,1826 365×435 r20
     heights   button 28/20/26
     svg       16×16 · 11×16 · 10×10 · 28×14

390  h1        44,12
     table     32,5021 327×373
     grid      32,656 327×226 · 32,2662 327×226 · 32,1860 327×226 · 32,3064 327×226
     surfaces  16,102 359×91 r20 · 16,217 359×91 r20 · 16,331 359×91 r20 · 16,446 359×91 r20 · 16,561 359×377 r20 · 16,962 359×377 r20 · 16,2567 359×377 r20 · 16,1363 359×377 r20
     heights   button 28/20/26
     svg       16×16 · 11×16 · 12×12
```

## Reports

Rows open analyses. Table selections and chart interactions belong to different scopes.

```text
1440 h1        264,16
     table     236,105 1180×1681
     heights   button 28/30
     svg       16×16 · 12×12

820  h1        264,16
     table     236,105 560×1681
     heights   button 28/30
     svg       16×16 · 12×12

390  h1        44,12
     table     16,109 359×1681
     surfaces  16,53 359×44 r9999 s
     heights   button 28/30
     svg       16×16 · 12×12
```

## Live View

Small local summaries over a spatial workspace. Keep controls from occluding the area of interest.

```text
1440 h1        260,20
     surfaces  244,68 328×83 r8 · 244,167 328×83 r8 · 244,266 328×83 r8 · 244,365 328×83 r8 · 244,464 328×253 r8 · 244,733 328×195 r8 · 244,944 328×190 r8 · 244,1150 328×188 r8
     heights   button 28/20/26 · input 20
     svg       16×16

820  h1        260,20
     surfaces  236,1062 271×83 r8 · 515,1062 271×83 r8 · 236,1153 271×83 r8 · 515,1153 271×83 r8 · 236,1244 549×253 r8 · 236,1505 549×195 r8 · 236,1708 549×190 r8 · 236,1906 549×188 r8
     heights   button 28/20/26 · input 20
     svg       16×16

390  h1        40,16
     surfaces  16,634 343×83 r8 · 16,725 343×83 r8 · 16,816 343×83 r8 · 16,907 343×83 r8 · 16,998 343×253 r8 · 16,1259 343×195 r8 · 16,1462 343×190 r8 · 16,1660 343×188 r8
     heights   button 28/20/26 · input 20
     svg       16×16
```

## Sales over time

Inspect a measure across dates with adjustable visualization and query.

```text
1440 h1        368,16
     h2        1156,172 · 1156,501 · 1156,578 · 1156,731
     table     236,747 884×1882
     tablist   1148,113 256×32
     surfaces  236,101 884×157 r20 s · 242,145 872×172 r8 · 236,206 884×52 r12 · 236,274 884×430 r20 s · 236,784 200×56 s · 236,841 200×56 s · 236,897 200×56 s · 236,953 200×56 s
     heights   button 28 · input 14 · textarea 40
     svg       16×16 · 14×14 · 12×12 · 22×22

820  h1        368,16
     table     236,762 560×1882
     grid      256,388 520×271
     surfaces  236,116 560×157 r20 s · 242,160 548×190 r8 · 236,221 560×52 r12 · 236,289 560×430 r20 s · 236,799 200×56 s · 236,856 200×56 s · 236,912 200×56 s · 236,968 200×56 s
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

390  h1        56,12
     table     16,440 359×1882
     grid      32,228 327×165
     surfaces  16,141 359×300 r20 s
     heights   button 28/20
     svg       16×16 · 12×12 · 22×22
```

## Conversion breakdown

Compare stages and their denominators. Preserve scope when switching visualization.

```text
1440 h1        368,16
     h2        1156,172 · 1156,361 · 1156,438 · 1156,519
     table     236,747 884×1882
     tablist   1148,113 256×32
     surfaces  236,101 884×157 r20 s · 242,145 872×244 r8 · 236,206 884×52 r12 · 236,274 884×430 r20 s · 236,784 200×56 s · 236,841 200×56 s · 236,897 200×56 s · 236,953 200×56 s
     heights   button 28 · input 16 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

820  h1        368,16
     table     236,762 560×1882
     surfaces  236,116 560×157 r20 s · 242,160 548×281 r8 · 236,221 560×52 r12 · 236,289 560×430 r20 s · 236,799 200×56 s · 236,856 200×56 s · 236,912 200×56 s · 236,968 200×56 s
     heights   button 28 · input 16 · textarea 40
     svg       16×16 · 28×14 · 6×6 · 12×12

390  h1        56,12
     table     16,440 359×1882
     surfaces  16,141 359×300 r20 s
     heights   button 28/20 · input 16
     svg       16×16 · 28×14 · 6×6 · 12×12
```

## Sessions by location

Compare places while retaining the date context.

```text
1440 h1        368,16
     h2        1156,172 · 1156,277 · 1156,410 · 1156,533
     tablist   1148,113 256×32
     surfaces  236,101 884×157 r20 s · 242,145 872×190 r8 · 236,206 884×52 r12 · 236,273 884×360 r20 s · 1136,101 280×644 r20 s · 1156,157 240×97 b1 · 1156,262 240×125 b1 · 1156,395 240×115 b1
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

820  h1        368,16
     surfaces  236,116 560×157 r20 s · 242,160 548×208 r8 · 236,221 560×52 r12 · 236,288 560×360 r20 s
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

390  h1        56,12
     surfaces  16,140 370×360 r20 s
     heights   button 28
     svg       16×16 · 12×12
```

## Customer cohorts

Compare groups over periods. Keep cohort identity attached to its row.

```text
1440 h1        368,16
     h2        1156,172 · 1156,261 · 1156,350 · 1156,439 · 1156,560
     table     236,101 884×521
     tablist   1148,113 256×32
     surfaces  236,101 884×506 r20 · 236,101 884×74 r20 · 1136,101 280×497 r20 s · 1156,424 240×105 b1
     heights   button 28/32 · input 16
     svg       16×16 · 12×12

820  h1        368,16
     table     236,101 560×521
     surfaces  236,101 560×506 r20 · 236,101 560×74 r20
     heights   button 28
     svg       16×16

390  h1        56,12
     table     16,141 370×521
     surfaces  16,141 370×506 r20 · 16,141 370×74 r20
     heights   button 28
     svg       16×16
```

## Customer RFM analysis

Inspect a distribution by recency, frequency and monetary value. Compare with a standard time series.

```text
1440 h1        368,16
     h2        1156,172 · 1156,361 · 1156,438 · 1156,519
     tablist   1148,113 256×32
     surfaces  236,101 884×157 r20 s · 242,145 872×172 r8 · 236,206 884×52 r12 · 236,273 884×360 r20 s · 1136,101 280×550 r20 s · 1156,157 240×181 b1 · 1156,504 240×135 b1 · 1188,573 208×60 r8
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

820  surfaces  236,101 560×157 r20 s · 242,145 548×226 r8 · 236,206 560×52 r12 · 236,273 560×360 r20 s
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

390  h1        56,12
     surfaces  16,140 370×360 r20 s
     heights   button 28
     svg       16×16 · 12×12
```

## Finance summary

Compare a group of results to the editable single-report workspace.

```text
1440 h1        368,16
     grid      653,196 747×169
     surfaces  236,101 377×664 r26 · 252,147 345×75 r8 · 252,222 345×75 r8 · 252,298 345×75 r8 · 252,373 345×75 r8 · 252,448 345×75 r8 · 252,523 345×75 r8 · 252,599 345×75 r8
     heights   button 28/20/24
     svg       16×16 · 12×12

820  h1        368,16
     grid      447,196 333×169
     surfaces  431,101 365×320 r26
     heights   button 28/20/24
     svg       16×16 · 12×12

390  h1        56,12
     grid      32,880 327×169
     surfaces  16,97 359×664 r26 · 32,143 327×75 r8 · 32,218 327×75 r8 · 32,294 327×75 r8 · 32,369 327×75 r8 · 32,444 327×75 r8 · 32,519 327×75 r8 · 32,595 327×75 r8
     heights   button 28/20/24
     svg       16×16 · 12×12
```

## Current visitors

A report about current activity differs from a spatial live view.

```text
1440 h1        368,16
     h2        1156,172 · 1156,249 · 1156,298 · 1156,379
     table     236,747 884×110
     tablist   1148,113 256×32
     surfaces  236,101 884×157 r20 s · 242,145 872×154 r8 · 236,206 884×52 r12 · 236,274 884×430 r20 s · 1136,101 280×432 r20 s · 1156,364 240×157 b1
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

820  h1        368,16
     table     236,762 560×110
     surfaces  236,116 560×157 r20 s · 242,160 548×154 r8 · 236,221 560×52 r12 · 236,289 560×430 r20 s
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

390  h1        56,12
     table     16,440 370×110
     surfaces  16,141 370×300 r20 s
     heights   button 28/20
     svg       16×16 · 12×12
```

## Sessions by device

Compare categories in the same time range. Check the denominator before choosing a chart.

```text
1440 h1        368,16
     h2        1156,172 · 1156,277 · 1156,354 · 1156,471
     tablist   1148,113 256×32
     surfaces  236,101 884×157 r20 s · 242,145 872×190 r8 · 236,206 884×52 r12 · 236,273 884×360 r20 s · 1136,101 280×582 r20 s · 1156,157 240×97 b1 · 1156,339 240×109 b1 · 1156,456 240×215 b1
     heights   button 28 · input 16 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

820  h1        368,16
     surfaces  236,116 560×157 r20 s · 242,160 548×190 r8 · 236,221 560×52 r12 · 236,288 560×360 r20 s
     heights   button 28 · textarea 40
     svg       16×16 · 12×12 · 22×22 · 24×24

390  h1        56,12
     surfaces  16,140 370×360 r20 s
     heights   button 28
     svg       16×16 · 12×12
```
