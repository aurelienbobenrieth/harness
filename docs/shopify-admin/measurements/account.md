# Store setup and access · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## General

Multiple headed groups for unrelated store defaults. Compare compact controls with editing destinations.

```text
1440 h1        344,24 · 512,64
     h2        468,128 · 468,402 · 468,875 · 468,1090 · 468,1394 · 468,1603 · 468,1926
     surfaces  468,165 784×202 r20 · 468,439 784×404 r20 · 468,439 784×72 r20 s · 468,523 784×288 r20 s · 468,931 784×124 r20 s · 468,1127 784×232 r20 s · 468,1431 784×137 r20 · 468,1640 784×251 r20
     heights   button 20/22/28 · input 20/14/16 · select 30 · checkbox 16
     svg       16×16 · 32×32 · 11×11

820  h1        344,24 · 376,64
     h2        332,128 · 332,442 · 332,1027 · 332,1334 · 332,1658 · 332,1887 · 332,2210
     surfaces  332,165 436×242 r20 · 332,479 436×516 r20 · 332,479 436×92 r20 s · 332,583 436×360 r20 s · 332,1103 436×196 r20 s · 332,1371 436×252 r20 s · 332,1695 436×157 r20 · 332,1924 436×251 r20
     heights   button 20/22/28 · input 20/14/16 · select 30 · checkbox 16
     svg       16×16 · 32×32 · 11×11

390  h1        76,60
     h2        32,124 · 32,518 · 32,1171 · 32,1498 · 32,1882 · 32,2131 · 32,2454
     surfaces  32,161 315×322 r20 · 32,555 315×584 r20 · 32,555 315×124 r20 s · 32,691 315×396 r20 s · 32,1247 315×216 r20 s · 32,1535 315×312 r20 s · 32,1919 315×177 r20 · 32,2168 315×251 r20
     heights   button 28/20/22 · input 20/14/16 · select 30 · checkbox 16
     svg       16×16 · 32×32 · 11×11
```

## Users

One contained directory inside settings. Check the available width after both navigation and insets.

```text
1440 h1        344,24 · 468,64
     table     478,166 764×366
     tablist   476,133 660×28
     surfaces  468,125 784×417 r20 s · 468,125 784×45 r10
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        344,24 · 332,64
     table     342,166 416×366
     tablist   340,133 312×28
     surfaces  332,125 436×417 r20 s · 332,125 436×45 r10
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        32,60
     table     42,166 306×366
     tablist   40,129 178×28
     surfaces  32,121 326×436 r20 s · 32,121 326×49 r20
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Plan

Small plan-dependent surface. The available operations depend on the account.

```text
1440 h1        468,56
     h2        468,131 · 484,184
     surfaces  468,168 784×54 r20

820  h1        332,56
     h2        332,131 · 348,184
     surfaces  332,168 436×54 r20

390  h1        32,60
     h2        32,124 · 48,177
     surfaces  32,161 326×54 r20
     heights   button 28
     svg       16×16
```

## Billing

Organization context with summary and a separate list. Keep the payer and period clear. The store entry redirected to organization billing.

```text
1440 h1        344,24 · 468,64
     h2        468,128 · 468,337
     table     478,425 764×365
     tablist   476,382 660×28
     surfaces  468,165 784×133 r20 s · 468,374 784×457 r20 s · 468,374 784×45 r10
     heights   button 48/28 · checkbox 16
     svg       11×11 · 16×16

820  h1        344,24 · 332,64
     h2        332,128
     table     349,505 402×407
     surfaces  332,165 436×183 r20 s · 348,217 404×54 r8 b1 · 332,368 436×601 r20 s · 348,424 404×489 r8 b1
     svg       16×16

390  h1        44,20 · 32,60
     h2        32,124 · 32,353
     table     42,445 295×365
     tablist   40,398 470×28
     surfaces  32,161 315×153 r20 s · 32,390 315×476 r20 s · 32,390 315×49 r20
     heights   button 28/48 · checkbox 16
     svg       11×11 · 16×16
```

## Apps

Installed integrations in a contained directory. Distinguish managing a connection from opening the app.

```text
1440 h1        344,24 · 468,64
     table     478,166 764×459
     tablist   476,133 680×28
     surfaces  468,125 784×510 r20 · 468,125 784×45 r10
     heights   button 28
     svg       16×16

820  h1        344,24 · 332,64
     table     342,166 416×459
     tablist   340,133 332×28
     surfaces  332,125 436×510 r20 · 332,125 436×45 r10
     heights   button 28
     svg       16×16

390  h1        32,60
     table     42,166 295×639
     tablist   40,129 73×28
     surfaces  32,121 315×694 r20 · 32,121 315×49 r20
     heights   button 28
     svg       16×16
```

## Sales channels

Manage a destination or open its workspace. Keep ownership of channel-specific content clear.

```text
1440 h1        344,24 · 468,64
     table     478,166 764×247
     tablist   476,133 680×28
     surfaces  468,125 784×298 r20 · 468,125 784×45 r10
     heights   button 28
     svg       16×16

820  h1        344,24 · 332,64
     table     342,166 416×247
     tablist   340,133 332×28
     surfaces  332,125 436×298 r20 · 332,125 436×45 r10
     heights   button 28
     svg       16×16

390  h1        32,60
     table     42,166 306×247
     tablist   40,129 73×28
     surfaces  32,121 326×302 r20 · 32,121 326×49 r20
     heights   button 28
     svg       16×16
```

## Domains

A single-row directory can retain its headings and actions.

```text
1440 h1        344,24 · 468,64
     table     478,131 764×74
     surfaces  468,125 784×80 r20 s
     heights   button 28
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     table     342,131 416×74
     surfaces  332,125 436×80 r20 s
     heights   button 28
     svg       16×16 · 12×12

390  h1        32,60
     table     42,127 306×72
     surfaces  32,121 326×78 r20 s
     heights   button 28
     svg       16×16 · 12×12
```

## Languages

A contained list and subsidiary group. Keep availability separate from publication.

```text
1440 h1        344,24 · 468,64
     h3        536,322
     table     478,153 764×127
     surfaces  468,147 784×143 r20 s · 468,306 784×92 r20 s · 484,322 752×60 r12
     heights   button 28/32/20/24
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h3        400,358
     table     342,173 416×143
     surfaces  332,167 436×159 r20 s · 332,342 436×112 r20 s · 348,358 404×80 r12
     heights   button 28/32/40/24/20
     svg       16×16 · 12×12

390  h1        32,60
     h3        100,369
     table     42,169 306×143
     surfaces  32,163 326×174 r20 s · 32,353 326×72 r20 s
     heights   button 28/32/40/24/20
     svg       16×16 · 12×12
```

## Brand

Group visual assets and identity choices by use.

```text
1440 h1        449,24 · 468,64
     h2        484,422 · 484,638 · 468,1091 · 468,1537 · 468,1907 · 468,2331 · 468,2548 · 468,2765
     h3        484,676 · 484,848 · 484,1148 · 484,1305 · 484,1594 · 484,1735
     surfaces  468,125 784×931 r20 s · 468,1128 784×374 r20 s · 468,1574 784×298 r20 s · 468,1944 784×352 r20 s · 484,1996 752×150 r4 b1 · 468,2368 784×145 r20 s · 468,2585 784×145 r20 s · 468,2802 784×88 r20 s
     heights   button 69/45/20/28 · select 30
     svg       16×16

820  h1        437,24 · 321,64
     h2        337,422 · 337,638 · 321,1091 · 321,1559 · 321,1929 · 321,2227 · 321,2444 · 321,2661
     h3        337,676 · 337,848 · 337,1148 · 337,1316 · 337,1616 · 337,1757
     surfaces  321,125 447×931 r20 s · 321,1128 447×396 r20 s · 321,1596 447×298 r20 s · 321,1966 447×226 r20 s · 337,2018 415×150 r4 b1 · 321,2264 447×145 r20 s · 321,2481 447×145 r20 s · 321,2698 447×88 r20 s
     heights   button 80/45/20/69
     svg       16×16

390  h1        32,60
     h2        48,418 · 48,652 · 32,1145 · 32,1669 · 32,2079 · 32,2541 · 32,2778 · 32,3015
     h3        48,690 · 48,882 · 48,1202 · 48,1388 · 48,1726 · 48,1887
     surfaces  32,121 315×989 r20 s · 32,1182 315×452 r20 s · 32,1706 315×338 r20 s · 32,2116 315×390 r20 s · 48,2188 283×150 r4 b1 · 32,2578 315×165 r20 s · 32,2815 315×165 r20 s · 32,3052 315×108 r20 s
     heights   button 98/45/20/28 · select 30
     svg       16×16
```

## Activity log

A settings destination can use a wide chronological table. Preserve event context while scanning.

```text
1440 h1        449,16
     table     316,105 1100×1681
     heights   button 28/20
     svg       16×16

820  h1        449,16
     table     316,105 480×1681
     heights   button 28/20
     svg       16×16

390  h1        56,12
     table     16,109 359×1681
     surfaces  16,53 359×44 r9999 s
     heights   button 28/20
     svg       16×16
```

## Contact details

A small group of related store values has its own editing surface.

```text
1440 h1        449,24 · 468,64
     h2        468,128 · 468,357
     surfaces  468,165 784×112 r20 s · 468,257 784×65 b1 s · 468,394 784×232 r20 · 468,394 784×180 r20 s
     heights   button 20/24 · input 20
     svg       16×16 · 12×12

820  h1        449,24 · 332,64
     h2        332,128 · 332,357
     surfaces  332,165 436×112 r20 s · 332,257 436×65 b1 s · 332,394 436×270 r20 · 332,394 436×198 r20 s
     heights   button 20/24 · input 20
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,124 · 32,353
     surfaces  32,161 326×112 r20 s · 32,253 326×65 b1 s · 32,390 326×270 r20 · 32,390 326×198 r20 s
     heights   button 20/24 · input 20
     svg       16×16 · 12×12
```
