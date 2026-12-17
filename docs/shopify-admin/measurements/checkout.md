# Checkout, payments and fulfillment · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Payments

Several configuration groups with independent setup and availability. Never imply activation from visibility.

```text
1440 h1        344,24 · 468,64
     h2        510,125 · 468,244 · 468,372 · 468,695 · 468,843 · 468,986
     h3        496,469
     surfaces  468,109 784×100 r20 · 468,281 784×56 r20 · 468,409 784×254 r20 s · 484,457 752×120 r8 · 484,589 752×58 r8 b1 · 468,751 784×60 r20 · 468,899 784×52 r20 · 468,1023 784×232 r20
     heights   button 28/24/20
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h2        374,125 · 332,244 · 332,372 · 332,751 · 332,919 · 332,1082
     h3        360,469
     surfaces  332,109 436×100 r20 · 332,281 436×56 r20 · 332,409 436×310 r20 s · 348,457 404×160 r8 · 348,629 404×74 r8 b1 · 332,827 436×60 r20 · 332,995 436×52 r20 · 332,1119 436×232 r20
     heights   button 28/24/20
     svg       16×16 · 12×12

390  h1        32,60
     h2        74,121 · 32,280 · 32,432 · 32,943 · 32,1095 · 32,1318
     h3        60,593
     surfaces  32,105 315×140 r20 · 32,317 315×80 r20 · 32,469 315×442 r20 s · 48,581 283×220 r8 · 48,813 283×82 r8 b1 · 32,1171 315×72 r20 · 32,1355 315×232 r20
     heights   button 28/20
     svg       16×16 · 12×12
```

## Payment customizations

Inspect configured adjustments separately from payment providers.

```text
1440 h1        461,24 · 468,64
     h2        697,371
     surfaces  468,125 784×376 r20 s
     heights   button 28
     svg       16×16

820  h1        461,24 · 332,64
     h2        387,371
     surfaces  332,125 436×376 r20 s
     heights   button 28
     svg       16×16

390  h1        32,60
     h2        32,367
     surfaces  32,121 326×376 r20 s
     heights   button 28
     svg       16×16
```

## Checkout

Configuration management plus several groups of controls. Scope changes to the chosen context.

```text
1440 h1        344,24 · 468,64
     h2        468,125 · 468,279 · 468,598 · 468,886 · 468,1276 · 468,1424 · 468,1923 · 468,2051
     h3        484,1620 · 484,1724
     surfaces  468,181 784×66 r20 s · 468,335 784×228 r20 s · 468,635 784×219 r20 s · 468,942 784×302 r20 s · 484,1024 752×68 r8 b1 · 468,1332 784×60 r20 s · 468,1480 784×408 r20 s · 484,1496 752×72 r20
     heights   button 28/22 · input 16/14 · select 30 · checkbox 16
     svg       16×16 · 14×14 · 11×11 · 12×12

820  h1        344,24 · 332,64
     h2        332,125 · 332,319 · 332,678 · 332,966 · 332,1356 · 332,1504 · 332,2043 · 332,2171
     h3        348,1740 · 348,1844
     surfaces  332,181 436×106 r20 s · 332,395 436×248 r20 s · 332,715 436×219 r20 s · 332,1022 436×302 r20 s · 348,1104 404×68 r8 b1 · 332,1412 436×60 r20 s · 332,1580 436×428 r20 s · 348,1596 404×92 r20
     heights   button 28/22 · input 16/14 · select 30 · checkbox 16
     svg       16×16 · 14×14 · 11×11 · 12×12

390  h1        32,60
     h2        32,121 · 32,335 · 32,750 · 32,1062 · 32,1592 · 32,1760 · 32,2419 · 32,2547
     h3        48,2056 · 48,2180
     surfaces  32,197 315×106 r20 s · 32,411 315×304 r20 s · 32,787 315×243 r20 s · 32,1138 315×422 r20 s · 48,1260 283×68 r8 b1 · 32,1668 315×60 r20 s · 32,1836 315×508 r20 s · 48,1852 283×132 r20
     heights   button 28/22 · input 16/14 · select 30 · checkbox 16
     svg       16×16 · 14×14 · 11×11 · 12×12
```

## Customer accounts

Entry points, configuration and access decisions have separate scopes.

```text
1440 h1        344,24 · 468,64
     h2        510,125 · 468,288 · 468,432 · 468,838
     surfaces  468,109 784×144 r20 · 468,325 784×72 r20 · 468,469 784×334 r20 · 468,469 784×72 r20 s · 468,553 784×250 r20 s · 468,875 784×463 r20 · 468,875 784×137 r20 s · 468,1024 784×52 r20
     heights   button 22/28/20 · input 16
     svg       16×16

820  h1        344,24 · 332,64
     h2        374,125 · 332,328 · 332,492 · 332,978
     surfaces  332,109 436×184 r20 · 332,365 436×92 r20 · 332,529 436×414 r20 · 332,529 436×92 r20 s · 332,633 436×310 r20 s · 332,1015 436×563 r20 · 332,1015 436×197 r20 s · 332,1224 436×72 r20
     heights   button 22/28/20 · input 16
     svg       16×16

390  h1        32,60
     h2        74,121 · 32,344 · 32,508 · 32,1070
     surfaces  32,105 315×204 r20 · 32,381 315×92 r20 · 32,545 315×490 r20 · 32,545 315×112 r20 s · 32,669 315×366 r20 s · 48,967 283×52 r8 · 32,1107 315×679 r20 · 32,1107 315×237 r20 s
     heights   button 28/22/20 · input 16
     svg       16×16
```

## Authentication

Identify how a customer can sign in. Preserve the consequences of changing access.

```text
1440 h1        520,24 · 468,64
     h2        468,150 · 468,263 · 468,464 · 468,608
     surfaces  468,187 784×242 r20 · 468,187 784×64 r20 s · 468,263 784×166 r20 s · 468,501 784×72 r20 · 468,645 784×64 r20
     heights   input 16
     svg       16×16

820  h1        520,24 · 332,64
     h2        332,150 · 332,263 · 332,464 · 332,628
     surfaces  332,187 436×242 r20 · 332,187 436×64 r20 s · 332,263 436×166 r20 s · 332,501 436×92 r20 · 332,665 436×64 r20
     heights   input 16
     svg       16×16

390  h1        32,60
     h2        32,146 · 32,259 · 32,460 · 32,624
     surfaces  32,183 315×242 r20 · 32,183 315×64 r20 s · 32,259 315×166 r20 s · 32,497 315×92 r20 · 32,661 315×64 r20
     heights   input 16
     svg       16×16
```

## Shipping and delivery

Repeated nested groups and local tables. Keep location, rate and delivery scope visible.

```text
1440 h1        344,24 · 468,64
     h2        468,128 · 529,251 · 468,970 · 468,1184 · 468,1403 · 468,1551
     h3        484,181 · 484,618 · 484,683 · 484,748 · 484,813 · 484,878
     table     495,331 730×134 · 478,1227 764×134
     surfaces  468,165 784×770 r20 s · 484,234 752×74 r12 b1 · 484,320 752×156 r8 b1 · 485,321 750×144 r8 · 484,528 752×54 r8 b1 · 468,1007 784×142 r20 · 468,1221 784×150 r20 s · 468,1459 784×60 r20
     heights   button 20/28
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h2        332,128 · 393,251 · 332,1126 · 332,1340 · 332,1559 · 332,1727
     h3        348,181 · 348,714 · 348,799 · 348,884 · 348,949 · 348,1034
     table     359,371 382×190 · 342,1383 416×134
     surfaces  332,165 436×926 r20 s · 348,234 404×114 r12 b1 · 348,360 404×212 r8 b1 · 349,361 402×200 r8 · 348,624 404×54 r8 b1 · 332,1163 436×142 r20 · 332,1377 436×150 r20 s · 332,1635 436×60 r20
     heights   button 20/28
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,124 · 93,280 · 32,1168 · 32,1382 · 32,1641 · 32,1813
     h3        48,177 · 48,811 · 48,877 · 48,943 · 48,1009 · 48,1075
     table     59,440 261×218 · 42,1425 295×134
     surfaces  32,161 315×972 r20 s · 48,263 283×154 r12 b1 · 48,429 283×240 r8 b1 · 49,430 281×228 r8 · 48,721 283×54 r8 b1 · 32,1205 315×142 r20 · 32,1419 315×150 r20 s
     heights   button 28/20
     svg       16×16 · 12×12
```

## Local delivery

Scope availability by fulfillment location.

```text
1440 h1        533,24 · 468,64
     h3        520,163 · 520,228
     surfaces  468,147 784×137 r20 s
     svg       16×16

820  h1        533,24 · 332,64
     h3        384,183 · 384,276
     surfaces  332,167 436×165 r20 s
     svg       16×16

390  h1        32,60
     h3        84,179 · 84,292
     surfaces  32,163 326×185 r20 s
     svg       16×16
```

## Pickup in store

Group pickup choices by location. Keep fulfillment instructions in the selected context.

```text
1440 h1        533,24 · 468,64
     h2        468,128 · 468,406
     h3        520,253 · 520,318
     surfaces  468,165 784×209 r20 · 468,237 784×137 r20 · 468,165 784×72 r20 · 468,462 784×60 r20
     heights   button 28
     svg       16×16

820  h1        533,24 · 332,64
     h2        332,128 · 332,454
     h3        384,273 · 384,366
     surfaces  332,165 436×257 r20 · 332,257 436×165 r20 · 332,165 436×92 r20 · 332,530 436×60 r20
     heights   button 28
     svg       16×16

390  h1        32,60
     h2        32,124 · 32,490
     h3        84,289 · 84,402
     surfaces  32,161 326×297 r20 · 32,273 326×185 r20 · 32,161 326×112 r20
     heights   button 28
     svg       16×16
```

## Pickup points

Check availability and distinguish carrier points from store pickup.

```text
1440 h1        533,24 · 468,64
     h3        520,163 · 520,228 · 520,293
     surfaces  468,147 784×182 r20
     svg       16×16

820  h1        533,24 · 332,64
     h3        384,163 · 384,228 · 384,293
     surfaces  332,147 436×182 r20
     svg       16×16

390  h1        32,60
     h3        84,179 · 84,292 · 84,357
     surfaces  32,163 326×230 r20
     svg       16×16
```

## Taxes and duties

Regional rows and global options. Identify which jurisdiction a change would affect.

```text
1440 h1        344,24 · 468,64
     h2        468,128 · 468,269 · 468,1064 · 468,1272 · 468,1481
     table     478,365 764×590
     surfaces  468,165 784×72 r20 · 468,325 784×704 r20 · 468,325 784×640 r20 s · 468,325 784×44 r10 · 468,1101 784×136 r20 · 484,1169 752×52 r20 · 468,1309 784×137 r20 · 468,1518 784×202 r20
     heights   button 28/24 · input 28/16
     svg       16×16

820  h1        344,24 · 332,64
     h2        332,128 · 332,269 · 332,1104 · 332,1372 · 332,1581
     table     342,385 416×590
     surfaces  332,165 436×72 r20 · 332,345 436×724 r20 · 332,345 436×640 r20 s · 332,345 436×44 r10 · 332,1141 436×196 r20 · 348,1229 404×92 r20 · 332,1409 436×137 r20 · 332,1618 436×262 r20
     heights   button 28/24 · input 28/16
     svg       16×16

390  h1        32,60
     h2        32,124 · 32,325 · 32,1184 · 32,1512 · 32,1741
     table     42,445 295×590
     surfaces  32,161 315×92 r20 · 32,401 315×748 r20 · 32,401 315×644 r20 s · 32,1221 315×256 r20 · 48,1349 283×112 r20 · 32,1549 315×157 r20 · 32,1778 315×362 r20
     heights   button 28/24 · input 32/16
     svg       16×16
```

## Locations

Directory above related controls. Open one place to inspect its local capabilities.

```text
1440 h1        344,24 · 468,64
     h2        468,125 · 468,390 · 468,550 · 468,710
     h3        536,622
     table     478,217 764×141 · 478,772 764×141
     surfaces  468,181 784×177 r20 s · 468,446 784×72 r20 · 468,606 784×72 r20 s · 468,766 784×157 r20 s
     heights   button 28/30/20
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h2        332,125 · 332,405 · 332,585 · 332,765
     h3        400,677
     table     342,217 416×141 · 342,827 416×141
     surfaces  332,181 436×192 r20 s · 332,481 436×72 r20 · 332,661 436×72 r20 s · 332,821 436×157 r20 s
     heights   button 28/30/20
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,121 · 32,469 · 32,649 · 32,849
     h3        100,771
     table     42,241 295×141 · 42,931 295×161
     surfaces  32,197 315×200 r20 s · 32,545 315×72 r20 · 32,745 315×72 r20 s · 32,925 315×177 r20 s
     heights   button 28/30/20
     svg       16×16 · 12×12
```

## Location detail

Inspect one place and its fulfillment capabilities.

```text
1440 h1        460,24 · 468,64
     h2        468,379 · 468,612
     surfaces  468,109 784×238 r20 · 468,435 784×142 r20 · 468,649 784×272 r20
     heights   button 28/22/20 · input 20/16
     svg       16×16

820  h1        460,24 · 332,64
     h2        332,399 · 332,632
     surfaces  332,109 436×258 r20 · 332,455 436×142 r20 · 332,669 436×272 r20
     heights   button 28/22/20 · input 20/16
     svg       16×16

390  h1        32,68
     h2        32,451 · 32,800
     surfaces  32,121 315×298 r20 · 32,527 315×238 r20 · 32,837 315×308 r20
     heights   button 28/22/20 · input 20/16
     svg       16×16
```
