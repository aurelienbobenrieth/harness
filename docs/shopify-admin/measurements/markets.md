# Markets, rollouts and finance · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Markets

The border of the work area nearly coincides with the table. Compare with the graph view.

```text
1440 h1        264,16
     table     237,104 1178×171
     surfaces  236,57 1180×219 r20 · 273,58 1142×45 r10 · 237,56 1178×48 s
     heights   button 20/28 · input 28 · checkbox 16
     svg       16×16 · 20×20 · 28×28 · 11×11

820  h1        264,16
     table     237,104 558×171
     surfaces  236,57 560×219 r20 · 273,58 522×45 r10 · 237,56 558×48 s
     heights   button 20/28 · input 28 · checkbox 16
     svg       16×16 · 20×20 · 28×28 · 11×11

390  h1        44,12
     tablist   24,61 113×28
     surfaces  16,53 370×49 r20 · 16,55 370×48 s
     heights   button 28
     svg       16×16 · 27×27
```

## Market graph

Inspect relationships between markets independently of the list.

```text
1440 h1        370,16
     surfaces  236,57 1180×843 r12 · 401,339 365×457 r20 b1 s · 410,379 347×68 r12 b1 · 410,453 347×68 r12 b1 · 410,527 347×68 r12 b1 · 410,729 347×58 r12 b1 · 886,427 365×64 r20 b1 s · 886,535 365×64 r20 b1 s
     heights   button 28/68/58
     svg       16×16

820  h1        370,16
     surfaces  236,57 560×1123 r12 · 401,338 365×457 r20 b1 s · 410,379 347×68 r12 b1 · 410,453 347×68 r12 b1 · 410,527 347×68 r12 b1 · 410,729 347×58 r12 b1
     heights   button 28/68/58
     svg       16×16

390  h1        56,12
     surfaces  16,53 359×1195 r12 · 66,335 365×457 r20 b1 s · 75,375 347×68 r12 b1 · 75,449 347×68 r12 b1 · 75,523 347×68 r12 b1 · 75,725 347×58 r12 b1
     heights   button 28/68/58
     svg       16×16
```

## Catalogs

Start from the list of catalogs before scoping their contents.

```text
1440 h1        264,16
     table     236,105 1180×70
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        264,16
     table     236,105 560×70
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        44,12
     table     16,109 370×70
     surfaces  16,53 370×44 r9999 s
     heights   button 28/30/26 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Catalog detail

Review scope and product pricing in one catalog.

```text
1440 h1        375,24 · 337,64
     h2        337,318 · 337,519
     h3        433,644 · 433,698 · 433,763 · 433,816 · 433,869 · 433,922 · 433,975 · 433,1018
     table     337,601 966×888
     tablist   345,564 842×28
     surfaces  337,125 966×158 r20 s · 353,213 934×54 r8 b1 · 337,355 966×145 r20 s · 353,371 934×113 r8 b1 · 337,556 966×933 r20 s · 337,556 966×45 r10 · 337,553 966×48 s
     heights   button 28/16/32 · input 20/30/16 · select 30 · checkbox 16
     svg       11×11 · 20×20

820  h1        375,24 · 252,64
     h2        252,318 · 252,563
     h3        348,688 · 348,762 · 348,847 · 348,900 · 348,953 · 348,1006 · 348,1059 · 348,1102
     table     252,645 587×956
     tablist   260,608 392×28
     surfaces  252,125 516×158 r20 s · 268,213 484×54 r8 b1 · 252,355 516×189 r20 s · 268,371 484×157 r8 b1 · 252,600 516×1016 r20 s · 252,600 516×45 r10 · 252,597 516×48 s
     heights   button 28/16/32 · input 20/30/16 · select 30 · checkbox 16
     svg       16×16 · 11×11 · 12×12 · 28×28

390  h1        32,60
     h2        32,348 · 32,590
     h3        128,784 · 128,858 · 128,943 · 128,996 · 128,1049 · 128,1102 · 128,1155 · 128,1198
     table     32,741 587×956
     tablist   40,704 198×28
     surfaces  32,121 315×192 r20 s · 48,209 283×88 r8 b1 · 32,385 315×189 r20 s · 48,401 283×157 r8 b1 · 32,696 315×1001 r20 s · 32,696 315×49 r20 · 32,693 315×48 s
     heights   button 28/16/32/44 · input 20/30/16 · select 30 · checkbox 16
     svg       16×16 · 11×11 · 12×12 · 24×24
```

## Rollouts

Illustrated entry state. Keep explanation and next step together.

```text
1440 h1        264,16
     h2        252,265
     surfaces  966,80 428×241 r30 s · 971,85 418×231 r25 · 925,49 347×196 r30 s · 930,54 336×185 r25
     heights   button 20
     svg       16×16 · 12×12 · 14×14 · 18×18

820  h1        264,16
     h2        252,640
     surfaces  335,205 366×206 r30 s · 340,209 357×197 r25 · 300,179 296×167 r30 s · 305,183 287×158 r25
     heights   button 20
     svg       16×16 · 10×10 · 14×14 · 18×18

390  h1        44,12
     h2        32,382
     surfaces  79,102 228×128 r30 s · 82,105 222×123 r25 · 20,654 346×60 r10 · 20,714 346×60 r10 · 20,774 346×60 r10
     heights   button 20
     svg       16×16 · 6×6 · 14×14 · 18×18
```

## Credit

Compact eligibility or introductory surface in this store. Do not infer the enrolled workflow.

```text
1440 h1        264,24 · 428,64
     h2        452,149
     surfaces  428,125 784×394 r20 s · 452,325 300×170 r8 b1 s
     heights   button 28
     svg       16×16

820  h1        264,24 · 252,64
     h2        276,149
     surfaces  252,125 516×675 r20 s · 276,646 468×130 r8 b1 s
     heights   button 28
     svg       16×16

390  h1        44,20 · 32,60
     h2        56,145
     surfaces  32,121 315×783 r20 s · 56,710 267×170 r8 b1 s
     heights   button 28
     svg       16×16
```

## Bill Pay

Permission boundary. No access to the underlying workspace. Only the permission error was measured.

```text
1440 h2        686,221
     surfaces  510,45 620×324 r20 s

820  h2        376,221
     surfaces  252,45 516×324 r20 s

390  h2        61,217
     surfaces  32,41 326×344 r20 s
```

## Create rollout

Separate changes being prepared from release timing. Inspect a draft without publishing.

```text
1440 h1        370,16
     h2        1084,76 · 292,89 · 276,438 · 276,606
     aside     1084,66 280×717
     surfaces  276,73 760×86 r20 s · 276,175 760×228 r20 s · 276,475 760×96 r20 s · 276,643 760×140 r20 s · 725,659 295×108 r4 s
     heights   button 28/22 · input 20
     svg       16×16 · 12×12

820  h1        370,16
     h2        252,927 · 268,89 · 252,438 · 252,606
     aside     252,917 516×95
     surfaces  252,73 516×86 r20 s · 252,175 516×228 r20 s · 252,475 516×96 r20 s · 252,643 516×264 r20 s · 268,783 484×108 r4 s
     heights   button 28/22 · input 20
     svg       16×16 · 12×12

390  h1        56,12
     h2        32,1075 · 48,121 · 32,578 · 32,754
     aside     32,1065 315×95
     surfaces  32,105 315×126 r20 s · 32,247 315×296 r20 s · 32,615 315×104 r20 s · 32,791 315×264 r20 s · 48,931 283×108 r4 s
     heights   button 28/22 · input 20
     svg       16×16 · 12×12
```
