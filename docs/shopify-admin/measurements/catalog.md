# Merchandise and stock · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Products

Review inventory signals and manage records. The period and list view have distinct lifetimes.

```text
1440 h1        264,16
     table     236,195 1180×884
     surfaces  338,65 325×51 r20 · 678,65 414×58 r20 · 1108,65 300×51 r20 · 690,69 390×50 r16
     heights   button 28/32/20 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        264,16
     table     236,195 560×888
     surfaces  338,65 209×51 r20 · 563,65 267×58 r20 · 575,69 243×50 r16
     heights   button 28/32/20 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        44,12
     table     16,276 359×892
     surfaces  24,122 209×51 r20 · 249,122 267×58 r20 · 261,126 243×50 r16 · 16,220 359×44 r9999 s
     heights   button 28/20 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Collections

Curate a named grouping. Rows take priority over aggregate signals.

```text
1440 h1        264,16
     table     236,105 1180×182
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

820  h1        264,16
     table     236,105 560×182
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12

390  h1        44,12
     table     16,109 370×182
     surfaces  16,53 370×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       16×16 · 11×11 · 12×12
```

## Inventory

Repeated controls belong to cells. Protect the edited row and its location context across changes.

```text
1440 h1        264,16
     table     236,105 1180×1051
     heights   button 28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11

820  h1        264,16
     table     236,105 560×1051
     heights   button 28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11

390  h1        44,12
     table     16,153 359×1051
     surfaces  16,97 359×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       16×16 · 12×12 · 11×11
```

## Purchase orders

First-use surface. Distinguish an empty workflow from no matches.

```text
1440 h1        264,16
     h2        680,367
     heights   button 28
     svg       16×16

820  h1        264,16
     h2        370,367
     heights   button 28
     svg       16×16

390  h1        44,12
     h2        55,371
     surfaces  16,53 370×44 r9999 s
     heights   button 28
     svg       16×16
```

## Transfers

Broad first-use area. Explain where stock moves and provide one starting action.

```text
1440 h1        264,16
     h2        659,335
     surfaces  236,73 1180×432 r20 s
     heights   button 28
     svg       16×16

820  h1        264,16
     h2        349,335
     surfaces  236,73 560×432 r20 s
     heights   button 28
     svg       16×16

390  h1        44,12
     h2        34,331
     surfaces  16,69 370×432 r20 s
     heights   button 28
     svg       16×16
```

## Gift cards

Review individual instruments. Keep issue and export separate from opening an existing item.

```text
1440 h1        264,16
     table     236,105 1180×64
     heights   button 28/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11

820  h1        264,16
     table     236,105 560×64
     heights   button 28/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11

390  h1        44,12
     table     16,109 370×64
     surfaces  16,53 370×44 r9999 s
     heights   button 28/30 · checkbox 16
     svg       12×12 · 16×16 · 11×11
```

## Product detail

Work on parent attributes and variants. Preserve child identity across switches.

```text
1440 h1        375,16
     h2        276,1208 · 276,1425 · 276,1586
     h3        292,578 · 292,725 · 292,902
     aside     1084,66 280×1728
     iframe    280,320 752×150
     surfaces  278,75 756×99 r12 · 276,270 760×202 r20 s · 276,270 760×48 r20 · 276,472 760×109 b1 · 276,504 760×669 r20 · 276,558 760×615 r20 s · 276,1249 760×107 r12 b1 s · 276,1464 760×54 r12 b1 s
     heights   button 22/28 · input 21/14/40/30/16 · combobox 20 · select 26 · textarea 40
     svg       16×16 · 12×12 · 14×14

820  h2        252,1302 · 252,1519 · 252,1680
     h3        268,600 · 268,747 · 268,924
     aside     252,1898 516×455
     iframe    256,342 508×150
     surfaces  254,75 512×121 r12 · 252,292 516×202 r20 s · 252,292 516×48 r20 · 252,494 516×109 b1 · 252,526 516×741 r20 · 252,580 516×687 r20 s · 252,1343 516×107 r12 b1 s · 252,1558 516×54 r12 b1 s
     heights   button 22/28 · input 21/14/40/30/16 · combobox 20 · select 26 · textarea 40
     svg       16×16 · 12×12 · 14×14

390  h1        56,12
     h2        32,1571 · 32,1852 · 32,2013
     h3        48,717 · 48,900 · 48,1145
     aside     32,2243 315×455
     iframe    36,314 307×295
     surfaces  34,71 311×97 r12 · 32,264 315×347 r20 s · 32,264 315×48 r20 · 32,643 315×893 r20 · 32,697 315×839 r20 s · 48,1345 283×44 r12 s · 32,1612 315×171 r12 b1 s · 32,1891 315×54 r12 b1 s
     heights   button 22/28/20 · input 21/14/40/30/16 · combobox 20 · select 26
     svg       16×16 · 12×12 · 14×14
```

## Add product

Empty identity, media, grouping and options need a different hierarchy from a populated variant list.

```text
1440 h1        375,16
     h2        276,1285 · 276,1415 · 276,1629
     h3        292,625 · 292,772 · 292,1010
     table     292,804 728×121
     aside     1084,66 280×1651
     iframe    280,367 752×150
     surfaces  278,75 756×146 r20 s · 276,317 760×202 r20 s · 276,317 760×48 r20 · 276,519 760×109 b1 · 276,551 760×683 r20 · 276,605 760×629 r20 s · 276,1322 760×60 r20 · 276,1454 760×107 r12 b1 s
     heights   button 22/28/20 · input 40/30/16/20 · combobox 20 · select 26 · textarea 40
     svg       16×16 · 12×12

820  h1        375,16
     h2        252,1341 · 252,1612
     h3        268,625 · 268,772 · 268,1010
     table     268,804 484×121
     aside     252,1730 516×453
     iframe    256,367 508×150
     surfaces  254,75 512×146 r20 s · 252,317 516×202 r20 s · 252,317 516×48 r20 · 252,519 516×109 b1 · 252,551 516×755 r20 · 252,605 516×701 r20 s · 252,1374 516×170 r12 b1 s · 252,1648 516×72 r12
     heights   button 22/28/20 · input 40/30/16/20 · combobox 20 · textarea 40
     svg       16×16 · 12×12

390  h1        56,12
     h2        32,1578 · 32,1692 · 32,1970
     h3        48,766 · 48,949 · 48,1219
     table     48,981 283×121
     aside     32,2108 315×455
     iframe    36,363 307×295
     surfaces  34,71 311×146 r20 s · 32,313 315×347 r20 s · 32,313 315×48 r20 · 32,692 315×835 r20 · 32,746 315×781 r20 s · 48,1419 283×44 r12 s · 32,1731 315×171 r12 b1 s · 32,2006 315×92 r12
     heights   button 22/28/20 · input 40/30/16/20 · combobox 20 · select 26
     svg       16×16 · 12×12 · 14×14
```

## Collection detail

Edit the group and its membership with publication context alongside.

```text
1440 h1        390,16
     h2        276,470 · 276,926 · 276,1070
     aside     1084,66 280×1201
     iframe    280,267 752×150
     surfaces  1078,66 292×94 r20 · 276,217 760×202 r20 s · 276,217 760×48 r20 · 276,507 760×368 r20 s · 276,963 760×72 r20 s · 276,1107 760×128 r20
     heights   button 28 · input 21/40/20
     svg       16×16 · 14×14 · 10×10

820  h1        390,16
     h2        252,462 · 252,712 · 252,1107 · 252,1251
     iframe    256,267 508×150
     surfaces  252,217 516×202 r20 s · 252,217 516×48 r20 · 246,489 528×94 r20 · 252,749 516×307 r20 s · 252,1144 516×72 r20 s · 252,1288 516×128 r20
     heights   button 28/120 · input 21/40/20
     svg       16×16 · 14×14 · 10×10

390  h1        56,12
     h2        32,566 · 32,816 · 32,1418 · 32,1562
     iframe    36,371 307×150
     surfaces  32,321 315×202 r20 s · 32,321 315×48 r20 · 26,593 327×94 r20 · 32,853 315×514 r20 s · 32,1455 315×72 r20 s · 32,1599 315×128 r20
     heights   button 28/120/24 · input 21/40/20
     svg       16×16 · 14×14 · 10×10
```

## Create collection

Choose membership rules before there are members to manage.

```text
1440 h1        390,16
     h2        276,470 · 276,1016
     aside     1084,66 280×1115
     iframe    280,267 752×150
     surfaces  1078,66 292×94 r20 · 276,217 760×202 r20 s · 276,217 760×48 r20 · 276,507 760×474 r20 s · 276,1053 760×128 r20
     heights   button 28/42/120 · input 21/40
     svg       16×16

820  h1        390,16
     h2        252,462 · 252,712 · 252,1136
     iframe    256,267 508×150
     surfaces  252,217 516×202 r20 s · 252,217 516×48 r20 · 246,489 528×94 r20 · 252,749 516×352 r20 s · 252,1173 516×128 r20
     heights   button 120/28/24 · input 21/40
     svg       16×16

390  h1        56,12
     h2        32,566 · 32,816 · 32,1291
     iframe    36,371 307×150
     surfaces  32,321 315×202 r20 s · 32,321 315×48 r20 · 26,593 327×94 r20 · 32,853 315×403 r20 s · 32,1328 315×128 r20
     heights   button 120/28/24 · input 21/40
     svg       16×16
```

## Create purchase order

Choose source, destination and products before reviewing cost.

```text
1440 h1        421,24 · 337,64
     h2        986,128 · 986,347 · 986,744
     h3        1002,181
     surfaces  337,125 633×97 r20 s · 986,165 317×147 r20 s · 986,384 317×325 r20 s · 1002,562 285×78 r12 s · 986,781 317×62 r20 s
     heights   button 28/36 · input 20 · combobox 20/30 · textarea 52
     svg       16×16

820  h1        421,24 · 252,64
     h2        252,257 · 252,476 · 252,873
     h3        268,310
     surfaces  252,125 516×97 r20 s · 252,294 516×147 r20 s · 252,513 516×325 r20 s · 268,691 484×78 r12 s · 252,910 516×62 r20 s
     heights   button 28/36 · input 20 · combobox 20/30 · textarea 52
     svg       16×16

390  h1        32,60
     h2        32,365 · 32,584 · 32,956
     h3        48,133 · 48,204 · 48,418
     surfaces  32,121 315×141 r20 s · 32,278 315×52 r20 s · 32,402 315×147 r20 s · 32,621 315×300 r20 s · 32,993 315×62 r20 s
     heights   button 28/36 · combobox 30
     svg       16×16
```

## Create transfer

Both ends matter. Surface incomplete selections before suggesting movement.

```text
1440 h1        379,24 · 337,64
     h2        337,257
     surfaces  337,125 966×97 r20 s · 337,294 966×192 r20 s
     heights   button 28/36/24
     svg       16×16

820  h1        379,24 · 252,64
     h2        252,257
     surfaces  252,125 516×97 r20 s · 252,294 516×192 r20 s
     heights   button 28/36/24
     svg       16×16

390  h1        32,60
     h2        32,376 · 32,706
     h3        48,630
     surfaces  32,121 315×220 r20 s · 48,137 283×126 r12 b1 · 48,275 283×50 r12 b1 · 32,413 315×182 r20 s · 32,611 315×60 r20 s · 32,743 315×62 r20 s
     heights   button 28/36 · combobox 30
     svg       16×16
```
