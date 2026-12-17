# Media, rich text and embedded previews

[Intent index](README.md) · [Create product](editing.md#create-product) · [File editor](measurements/content.md#file-editor) · [Online store](measurements/channels.md)

## Insert an image into text

The product description toolbar opened a picker that organized existing files. The media upload area above the product title is a different entry point. Do not infer the same selection limit for both.

| Viewport   | Picker         | Search input   | Grid                                                  | Footer                                |
| ---------- | -------------- | -------------- | ----------------------------------------------------- | ------------------------------------- |
| 1440 × 900 | 230,84 980×732 | 282,158 485×30 | Six across, 99 square, first x274 y418, row pitch 179 | Cancel x1068, Done x1140, y772        |
| 820 × 1180 | 32,133 756×914 | 84,207 362×30  | Five across, 85 square, first x76 y467, pitch 165     | Cancel x646, Done x718, y1003         |
| 390 × 844  | 0,146 390×698  | 52,220 238×30  | Two across, 117 square, first x44 y460, pitch 197     | Done then Cancel at x16 y764 and y800 |

The title bar kept its 60 px height. Sort and view controls shrank to 28 px squares on phone. File size, usage and product filters formed a second row. Desktop view switcher at 1051,192 measured 139×80 with two 127×32 actions. In list mode thumbnails shrank to 40 square and rows advanced 49 px. The same choice occupied much less vertical space. Provide a list when metadata matters and a grid when recognition matters.

**Selection cardinality comes from the task.** At 390 each thumbnail had a small checkbox. Done initially reported disabled. Clicking the first image enabled Done and checked it. Clicking the second image left only the second checked. Cancel closed the sheet. Reopening from the toolbar showed no selection and Done was disabled again. No file was uploaded or inserted.

```text
Description → Additional controls → Insert image → tap A → tap B
                                              candidate A → B
             Cancel → reopen → no candidate
```

For app-owned controls, expose a single choice unambiguously to assistive technology. Preserve a stable asset ID when changing view. Keep the candidate separate from inserted content. After dismissal on phone, focus resolved to the page body in this sample. In an app, restore focus to the invoker or its surviving overflow trigger.

## Formatting a description

The inline toolbar at 1440 used 24 px commands and 40 px compound actions at y329. Formatting style had a 100 px trigger. An image action at x676 sat between link and video. At 390, formatting style, bold, italic, underline and color stayed directly visible. Additional controls at x306 opened a 206×68 palette with two rows.

| Row    | Commands visible at 390                       |
| ------ | --------------------------------------------- |
| First  | Alignment, link, image, video, table          |
| Second | Lists, indentation, remove formatting, source |

A toolbar can compress before the menu it opens does. At 390 the style picker was 198×399, with eight 48 px rows for paragraph, six heading levels and quotation. Opening the table action from overflow displayed a 220×418 menu. Insert table was available in an empty editor. Commands such as inserting a row or deleting a table remained visible but disabled. The viewport shifted to fit the menu. Escape from the table choices left the overflow tools visible in this run.

If the task edits selected text, restore the intended range when a secondary choice closes. Check selection across keyboard use, focus moving to a dialog and a collapsed cursor. Exercise these explicitly in an app. The empty-editor sample does not establish how Shopify restores a real selection.

## Active preview and alternatives

Visual inspection inside the Online Store frame. Coordinates in the [channel records](measurements/channels.md) describe the outer host. These observations describe what was visible inside. A development console took space at the bottom in this run.

- **Themes.** A storefront preview dominated the page. A lower gradient carried identity, save context, edit and overflow. At 820 the preview spanned roughly x252–768. Long identity and save text truncated on the left to preserve Edit and overflow. At 390 the storefront image itself used a mobile composition. The title truncated and actions moved below it. A preview should reflect its target layout, including its own navigation.
- **Drafts.** At 820 the separate draft section had import and new actions at heading level. Thumbnails, titles and origin or date were grouped per row. Edit, a split publish action and overflow occupied a second line. Import offered an archive upload and a repository connection. Discovery followed in its own section. No connection, upload, publish or theme change was attempted.
- **Preferences.** The narrow view kept Back and overflow in the header. A section heading preceded an outer card. An inset access setting paired a label and description with its toggle. A contextual information banner and a quieter dependent field group followed. Keep the explanation for a constrained choice near that choice. Never use live credentials in a fixture.

To transfer this hierarchy to an app, distinguish the active configuration from saved alternatives. Preview and edit can be available together. Activating a draft has a separate audience and consequence. Establish what visitors will see, when the switch becomes effective and whether reverting is supported before designing that action.
