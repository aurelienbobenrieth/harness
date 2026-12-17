# Test strategies

Choose by the blind spot. A single example that exposes the defect can be enough. Use existing tools first. Keep extra infrastructure only if it protects a continuing risk.

## What belongs in CI?

Group cases by observable outcome, including state after failure and forbidden effects. Exercise combinations when rules interact. Stop adding cases when they catch the same faults through the same path. Challenge that judgment with a plausible counterexample.

Keep required checks and the cheapest reliable protection for each critical behavior before merge. If only a real integration or a bounded model catches a critical fault, keep that check there. Measure the impact of slow additions on PR time.

Bound searches by cases, states or time. Explore further on demand or on a schedule when useful. Replay minimal failures on every relevant change. A timeout leaves the search incomplete.

| What could pass unnoticed?                  | Smallest useful change of perspective                                                                                                  |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Correct examples, broken rule elsewhere     | Generate valid inputs around boundaries and assert an independent law. `property-test-opportunity`                                     |
| Encoder and decoder share a mistake         | Anchor round trips with known wire values. For a rewrite, compare with a trusted independent implementation on their shared domain.    |
| No exact answer is easy to compute          | Vary an input in a way that must preserve or predictably change the result. Check that relation and anchor it with a known answer.     |
| Valid steps, wrong history                  | Model retries, cancellation and duplicates with simpler state. Check observable effects after each command. `temporal-coupling`        |
| Order changes the outcome                   | Force a failing interleaving at the real boundary with barriers. Check state after completion and on retry.                            |
| Failure partway through a write             | Fail one boundary call and inspect persisted state and subsequent reads. `no-swallowed-failure`                                        |
| Double or consumer drifts from provider     | Exercise the same contract against both sides. `fake-parity`, `integration-test-owns-its-boundary`                                     |
| Workspace hides an install defect           | Install the packed artifact in a clean consumer and import public entry points.                                                        |
| Last release's data becomes unreadable      | Run the migration on old fixtures and read the result. `persisted-snapshot-compat`                                                     |
| Green tests survive a broken implementation | Revert the fix or inject a targeted fault in isolation. `test-behavior-coverage`                                                       |
| Wrong data or unexpected access             | Check exact results and forbidden effects for a nearby negative case, including another role or tenant. `pinned-suspect-output`        |
| Timing or order dependence                  | Control clocks, randomness and IDs. Isolate state and replay a different order. `no-ambient-nondeterminism-in-tests`, `no-test-sleeps` |
| Valid refactors fail                        | Assert observable behavior and stable rendered output. `test-behavior-coverage`                                                        |

## Properties

Define the domain and law first. Generate inputs through domain constructors near the code they exercise. Check that risky regions are reached. Avoid heavy filtering and copying the algorithm. Bound the run, keep the seed and shrink path, and retain a minimal regression example. Use round trips only for lossless transforms.

## State models and formal verification

A sequential model cannot establish race freedom. If a critical invariant depends on many interacting transitions and a counterexample could change the design, try bounded model checking. Model only relevant actions and failures. Explore small schedules exhaustively, record assumptions and bounds, and replay counterexamples against real code. A passing model covers only the modeled states and assumptions. A concrete race may need just one controlled schedule.

## Contracts

Identify the assumption the consumer relies on. Check it against a disposable provider, verified provider contract or authorized sandbox. Run the same checks against a fake where one exists. Fixtures cover only recorded behavior. Keep live dependencies out of the fast loop.

## Mutation

A surviving fault may point to a weak assertion, missing behavior, wrong test selection, unreachable code or equivalent behavior. Investigate before adding tests. Restore the original and rerun. Use a scoped mutation tool if doubt spans several branches and the result would change the suite.
