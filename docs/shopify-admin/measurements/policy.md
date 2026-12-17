# Data, messaging and policies · layout samples

[Inventory and method](../inventory.md) · [Intent index](../README.md)

CSS pixels. Each block starts with viewport width. Coordinates are x,y from the viewport, followed by width × height for boxes. Surface suffixes give radius (r), top border (b) and presence of shadow (s). Heights sample controls. SVG sizes describe viewports. Interpret positions as observations at one moment.

## Customer events

Integration rows and connection status. An installed source alone does not establish data flow.

```text
1440 h1        344,24 · 468,64
     h2        468,128
     table     478,201 764×183
     surfaces  468,165 784×219 r20 s
     heights   button 28/20/30/36
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h2        332,128
     table     342,201 416×183
     surfaces  332,165 436×234 r20 s
     heights   button 28/20/30/36
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,124
     table     42,205 306×183
     surfaces  32,161 326×242 r20 s
     heights   button 28/20/30
     svg       16×16 · 12×12
```

## Notifications

Sender identity precedes routes to recipient groups and delivery mechanisms.

```text
1440 h1        344,24 · 468,64
     h2        468,125
     surfaces  468,181 784×62 r20 · 468,259 784×286 r20 · 468,259 784×202 r20 s · 468,473 784×72 r20 s
     heights   input 20
     svg       16×16

820  h1        344,24 · 332,64
     h2        332,125
     surfaces  332,201 436×62 r20 · 332,279 436×326 r20 · 332,279 436×222 r20 s · 332,513 436×92 r20 s
     heights   input 20
     svg       16×16

390  h1        32,60
     h2        32,121
     surfaces  32,197 326×62 r20 · 32,275 326×386 r20 · 32,275 326×282 r20 s · 32,569 326×92 r20 s
     heights   button 28 · input 20
     svg       16×16
```

## Customer notifications

Find a template by event and delivery channel.

```text
1440 h1        478,24 · 468,64
     h2        468,128 · 468,402 · 468,611 · 468,885 · 468,1094 · 468,1238 · 468,1772 · 468,2111
     h3        536,4010
     surfaces  468,165 784×202 r20 · 468,439 784×137 r20 · 468,648 784×202 r20 · 468,922 784×137 r20 · 468,1131 784×72 r20 · 468,1275 784×462 r20 · 468,1809 784×267 r20 · 468,2148 784×202 r20
     heights   button 20/28 · input 16
     svg       16×16

820  h1        478,24 · 332,64
     h2        332,128 · 332,402 · 332,611 · 332,885 · 332,1114 · 332,1278 · 332,1832 · 332,2231
     h3        400,4430
     surfaces  332,165 436×202 r20 · 332,439 436×137 r20 · 332,648 436×202 r20 · 332,922 436×157 r20 · 332,1151 436×92 r20 · 332,1315 436×482 r20 · 332,1869 436×327 r20 · 332,2268 436×262 r20
     heights   button 20/28 · input 16
     svg       16×16

390  h1        32,60
     h2        32,124 · 32,418 · 32,667 · 32,1001 · 32,1270 · 32,1434 · 32,2048 · 32,2467
     h3        100,4956
     surfaces  32,161 315×222 r20 · 32,455 315×177 r20 · 32,704 315×262 r20 · 32,1038 315×197 r20 · 32,1307 315×92 r20 · 32,1471 315×542 r20 · 32,2085 315×347 r20 · 32,2504 315×282 r20
     heights   button 28/20 · input 16
     svg       16×16
```

## Staff notifications

Separate event settings from recipient management.

```text
1440 h1        478,24 · 468,64
     h2        510,125 · 468,747
     surfaces  468,109 784×132 r20 · 468,257 784×455 r20 · 468,257 784×72 r20 s · 468,341 784×287 r20 s · 468,640 784×72 r20 s · 468,784 784×52 r20 s
     heights   button 28/20 · input 16
     svg       16×16

820  h1        478,24 · 332,64
     h2        374,125 · 332,827
     surfaces  332,109 436×152 r20 · 332,277 436×515 r20 · 332,277 436×72 r20 s · 332,361 436×327 r20 s · 332,700 436×92 r20 s · 332,864 436×52 r20 s
     heights   button 28/20 · input 16
     svg       16×16

390  h1        32,60
     h2        74,121 · 32,963
     surfaces  32,105 315×172 r20 · 32,293 315×635 r20 · 32,293 315×92 r20 s · 32,397 315×407 r20 s · 32,816 315×112 r20 s · 32,1000 315×52 r20 s
     heights   button 28/20 · input 16
     svg       16×16
```

## Webhooks

Configure machine delivery. Do not model this as another email template.

```text
1440 h1        478,24 · 468,64
     h2        468,253
     surfaces  468,165 784×60 r20 · 468,309 784×168 r20 s
     heights   button 28 · input 20
     svg       16×16

820  h1        478,24 · 332,64
     h2        332,253
     surfaces  332,165 436×60 r20 · 332,329 436×168 r20 s
     heights   button 28 · input 20
     svg       16×16

390  h1        32,60
     h2        32,245
     surfaces  32,321 326×188 r20 s
     heights   button 28 · input 20
     svg       16×16
```

## Custom data

Navigate by owner type before working on the definitions applicable to it.

```text
1440 h1        344,24 · 468,64
     h2        468,125 · 468,895
     h3        516,197 · 516,242 · 516,287 · 516,332 · 516,377 · 516,422 · 516,467 · 516,512
     table     478,991 764×101
     surfaces  468,181 784×682 r20 · 468,951 784×151 r20 s · 468,951 784×44 r10
     heights   button 28/30 · input 28
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h2        332,125 · 332,895
     h3        380,197 · 380,242 · 380,287 · 380,332 · 380,377 · 380,422 · 380,467 · 380,512
     table     342,1011 416×101
     surfaces  332,181 436×682 r20 · 332,971 436×151 r20 s · 332,971 436×44 r10
     heights   button 28/30 · input 28
     svg       16×16 · 12×12

390  h1        32,60
     h2        32,121 · 32,911
     h3        80,213 · 80,258 · 80,303 · 80,348 · 80,393 · 80,438 · 80,483 · 80,528
     table     42,1031 295×121
     surfaces  32,197 315×682 r20 · 32,987 315×175 r20 s
     heights   button 28/30 · input 32
     svg       16×16 · 12×12
```

## Product metafields

Manage definitions for a selected owner. Keep schema distinct from values on a product.

```text
1440 h1        571,24 · 468,64
     surfaces  468,125 784×230 r20 s · 468,125 784×45 r10 · 468,159 784×48 s
     heights   button 22/20 · input 28
     svg       16×16 · 13×13 · 28×28

820  h1        571,24 · 332,64
     surfaces  332,125 436×290 r20 s · 332,125 436×45 r10 · 332,159 436×48 s · 332,239 436×114 b1
     heights   button 28/22/20 · input 28
     svg       16×16 · 13×13 · 28×28

390  h1        32,60
     surfaces  32,121 326×319 r20 s · 32,175 326×48 s
     heights   button 28/26/20 · input 32
     svg       16×16 · 13×13 · 24×24
```

## Customer privacy

Group decisions with their scope and guidance. Follow the relevant policy or consent surface.

```text
1440 h1        344,24 · 468,64
     h2        468,128 · 510,181 · 468,762 · 468,971
     surfaces  468,165 784×418 r20 · 468,165 784×140 r20 · 468,317 784×266 r20 s · 484,515 752×52 r20 · 468,599 784×128 r20 · 468,599 784×56 r20 s · 468,799 784×137 r20 s · 468,1008 784×56 r20 s
     heights   button 20/24/28
     svg       16×16 · 12×12

820  h1        344,24 · 332,64
     h2        332,128 · 374,181 · 332,882 · 332,1091
     surfaces  332,165 436×518 r20 · 332,165 436×180 r20 · 332,357 436×326 r20 s · 348,595 404×72 r20 · 332,699 436×148 r20 · 332,699 436×56 r20 s · 332,919 436×137 r20 s · 332,1128 436×56 r20 s
     heights   button 20/24/28
     svg       16×16 · 12×12

390  h1        44,20 · 32,60
     h2        32,124 · 74,177 · 32,942 · 32,1211
     surfaces  32,161 315×538 r20 · 32,161 315×180 r20 · 32,353 315×346 r20 s · 48,611 283×72 r20 · 32,715 315×192 r20 · 32,715 315×80 r20 s · 32,979 315×197 r20 s · 32,1248 315×56 r20 s
     heights   button 20/24/28
     svg       16×16 · 12×12
```

## Consent banner

Separate configuration and preview. Verify regional scope before activating.

```text
1440 h1        509,24 · 468,64
     h2        468,128 · 517,486 · 468,840 · 468,1241
     h3        484,676
     tablist   480,405 764×28
     surfaces  468,165 784×210 r20 · 468,391 784×417 r20 s · 484,453 752×199 r10 b1 · 468,896 784×310 r20 s · 484,912 240×131 r8 · 740,912 240×131 r8 · 996,912 240×131 r8 · 484,1059 240×131 r8
     heights   button 28/20/35 · input 16/28
     svg       16×16

820  h1        509,24 · 332,64
     h2        332,128 · 381,506 · 332,939 · 332,1507
     h3        348,775
     tablist   344,425 416×28
     surfaces  332,165 436×230 r20 · 332,411 436×496 r20 s · 348,473 404×278 r10 b1 · 332,1015 436×457 r20 s · 332,1544 436×108 r20 · 332,1544 436×56 r20 · 332,1600 436×52 r20
     heights   button 28/20/50 · input 16/28
     svg       16×16

390  h1        32,60
     h2        32,124 · 81,602 · 32,1172 · 32,2074
     h3        48,1008
     tablist   44,521 247×28
     surfaces  32,161 315×330 r20 · 32,507 315×633 r20 s · 48,569 283×415 r10 b1 · 32,1248 315×751 r20 s · 48,1264 283×131 r8 · 48,1411 283×131 r8 · 48,1558 283×131 r8 · 48,1705 283×131 r8
     heights   button 28/20/33/35 · input 16/28
     svg       16×16
```

## Policies

Grouped entry points to policy text. The presence of an editor says nothing about publication.

```text
1440 h1        344,24 · 468,64
     h2        468,125 · 468,261
     surfaces  468,181 784×52 r20 · 468,317 784×322 r20
     heights   button 28
     svg       16×16

820  h1        344,24 · 332,64
     h2        332,125 · 332,305
     surfaces  332,201 436×76 r20 · 332,381 436×462 r20
     heights   button 28
     svg       16×16

390  h1        32,60
     h2        32,121 · 32,341
     surfaces  32,197 315×76 r20 · 32,417 315×482 r20
     heights   button 28
     svg       16×16
```

## Refund policy

Inspect the policy editing surface without changing its contents. The main region is the Policies page behind the editor. See the separate dialog note.

```text
1440 h1        344,24 · 468,64
     h2        468,125 · 468,261
     surfaces  468,181 784×52 r20 · 468,317 784×322 r20
     heights   button 28
     svg       16×16

820  h1        344,24 · 332,64
     h2        332,125 · 332,305
     surfaces  332,201 436×76 r20 · 332,381 436×462 r20
     heights   button 28
     svg       16×16

390  h1        44,20 · 32,60
     h2        32,121 · 32,341
     surfaces  32,197 326×76 r20 · 32,417 326×482 r20
     heights   button 28
     svg       16×16
```

## Data sharing opt-out

Scope a privacy destination independently of the banner.

```text
1440 h1        509,24 · 468,64
     h2        468,150 · 468,429
     surfaces  468,187 784×210 r20
     heights   button 28/20 · input 16 · select 30
     svg       16×16

820  h1        509,24 · 332,64
     h2        332,170 · 332,469
     surfaces  332,207 436×230 r20
     heights   button 28/20 · input 16 · select 30
     svg       16×16

390  h1        32,60
     h2        32,166 · 32,565
     surfaces  32,203 315×330 r20
     heights   button 28/20 · input 16 · select 30
     svg       16×16
```

## Fulfillment request preview

An embedded message preview inside settings. Compare available actions to an editable template. The inner message is excluded.

```text
1440 h1        478,24 · 377,64
     h2        393,141
     iframe    394,232 932×902
     surfaces  377,125 966×1031 r20 s · 393,183 934×957 r4 b1
     heights   button 28
     svg       16×16

820  h1        478,24 · 332,64
     h2        348,141
     iframe    349,232 402×902
     surfaces  332,125 436×1031 r20 s · 348,183 404×957 r4 b1
     heights   button 28
     svg       16×16

390  h1        32,60
     h2        48,137
     iframe    49,237 281×902
     surfaces  32,121 315×1040 r20 s · 48,179 283×966 r4 b1
     heights   button 28
     svg       16×16
```
