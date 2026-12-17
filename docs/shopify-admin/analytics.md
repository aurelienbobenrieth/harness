# Analytics · three meanings of a row

[Intent index](README.md) · [Choose a composition](tables.md) · [Public components](app-home.md#metrics)

## Dashboard

Analytics opened on a white canvas. A single row held the date, comparison and currency controls. The dashboard mixed four small metrics, larger visualizations, breakdown links and a cohort table.

```text
Gross sales       Returning customer rate     Fulfilled     Orders
Total sales over time (779 px)                Breakdown (377 px)
Sales by channel       Average order value    Sales by product
…
Customer cohort analysis                      Landing pages
```

- **At rest.** The top row used four 277 × 91 panels. The next row used a double span and a single span, each 377 px high. The gutters measured 24 px and the content inset 16 px. The panel and canvas were both white.
- **On hover.** Moving over Total sales over time revealed a shadow around that panel and a report link in its top right. Its neighbor stayed flat. The panel had 26 px corners even when its shadow was invisible. The heading offered a separate definition control.
- **Data states.** A monetary zero and a dash appeared side by side. Several panels showed a local no-data message while the chart, breakdown and other metrics remained. The breakdown used individual links on alternating row backgrounds. The cohort analysis had a row label and month columns.
- **At 390 px.** The headline metrics stacked into four 359 px wide rows before the first chart. [Products](products.md#grid) kept a horizontal strip at this width.

**Transfer.** A static screenshot hides the boundaries. For an app, expose a drill-down to keyboard and touch users as well. A chart with grid semantics and a table of records call for different interactions.

## Attribution

Growth → Attribution → Performance showed date, comparison, attribution model and traffic type controls, four headline metrics, then two full-width rankings. Each ranking had its own title, View all action and horizontal scroll area.

| State                                 | Observed                                                                                                                                                                                        |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop at rest                       | The channels panel occupied 1180 × 549 px. Its table used 1580 px of content width, a 31 px header and one 32 px data row. Space remained below it before campaigns.                            |
| Pointer in the blank part of channels | The entire panel gained a shadow. The campaigns panel stayed flat. This exposed the reserved area even when there were few rows.                                                                |
| View all on channels                  | A large dialog opened over Attribution with the channel report, date and comparison, query editor, chart, sortable detail and Save as. Escape returned to the dashboard with focus on View all. |
| At 390 px                             | Controls overflowed horizontally. Four metrics stacked. The first ranking row became a 359 px wide block with the channel name above labeled values.                                            |

**Transfer.** Preserve the relationship between summary and detail. Size an app panel to the data or a deliberate comparison grid. The observed empty space is a reason to test one row and a long list before adopting a fixed height.

## Directory and report

```text
Analytics → Reports                → pick a named report
Analytics → hover sales trend      → View report → Total sales over time
Growth → Attribution → View all    → channel report dialog → Esc → View all
```

The Reports directory used a flat, 1180 px searchable table with sortable columns, 33 px rows, name links and a pin action. After a 710 px vertical scroll, search had left the viewport and Name stayed at y=60. The rows identify destinations.

Inside **Total sales over time**, the rows represent measurements. The date, comparison and currency sat above a query editor and a separate result group. The chart formed the rounded top of this group and the table formed its rounded bottom. A 280 px controls panel on the right held exploration method, metrics, dimensions, visualization and filters.

| Interaction                                     | What changed                                                                                                                             | What stayed                                                                                              |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Hide Controls, then restore                     | Result width went from 884 to 1180 px and back. The gutter to the panel was 16 px.                                                       | Chart and table resized together. The 1600 px row content still overflowed.                              |
| Open Nest table with Hour as the sole dimension | The menu offered Flat and disabled Nested with a two-dimension minimum.                                                                  | No query edit was needed to see the constraint.                                                          |
| Scroll down 959 px                              | The chart and date controls moved off screen.                                                                                            | Report title, controls rail, column headings **and comparison totals** stayed in view above hourly rows. |
| Resize to 390 px                                | A 359 px viewport contained 1375 px of row content. Opening the exploration control showed a full-width panel with its own close button. | The table kept columns with Hour visible at the leading edge.                                            |

**Transfer.** A ranking can turn into labeled records. A time series may need its axes to stay aligned for comparison. Check whether a merchant can still associate a value with its period and baseline in the compact layout.

## Same report shell, different results

Additional [layout samples](measurements/insights.md) from the Reports directory. The numbers are positions of the sampled result, not fixed spaces for a chart.

| Report                                   | Table y at 1440 / 820 / 390 | Distinction                                                                                                         |
| ---------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Sales over time and conversion breakdown | 747 / 762 / 440             | A long result followed controls and visual output. Preserve the unit behind each column.                            |
| Current visitors                         | 747 / 762 / 440             | The result was only 110 high in this sample. Its starting position did not depend on getting a long table.          |
| Customer cohorts                         | 101 / 101 / 141             | The matrix began near the top. Do not reserve a generic chart area above every report.                              |
| Finance summary                          | 196 / 196 / 880             | The sampled table was 747 wide on desktop, 333 at 820, then 327 at 390. Preserve the related summary when stacking. |

Sessions by location, sessions by device and customer RFM analysis all exposed a query region and a tabbed 280 wide controls panel at desktop. Their sampled control groups differed. No table was captured in those frames. Validate the loaded result separately before choosing the visualization. A spatial Live View and a report about current visitors need different references.

## Limits

Interaction traces cover one dashboard configuration, one attribution view and one hourly report. No saved changes, date changes, new queries, exports or rearrangement. Matching labels across views establish the visible state. Propagation of subsequent edits, error recovery and keyboard parity remain unverified.
