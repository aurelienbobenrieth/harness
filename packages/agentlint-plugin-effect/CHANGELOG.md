# @aurelienbbn/agentlint-plugin-effect

## 0.3.1

### Patch Changes

- [#129](https://github.com/aurelienbobenrieth/harness/pull/129) [`dc7e20d`](https://github.com/aurelienbobenrieth/harness/commit/dc7e20d2874c6566fd16718fe4a538bce80856db) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Update runtime dependencies to `@oxlint/plugins` 1.97.0, `oxc-parser` 0.162.0 and `postcss` 8.5.35.

## 0.3.0

### Minor Changes

- [#106](https://github.com/aurelienbobenrieth/harness/pull/106) [`ef6851d`](https://github.com/aurelienbobenrieth/harness/commit/ef6851d11c0d7415d3e21d07743bf0eeb0da89a2) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Accept agentlint 0.10 (`>=0.3.0 <0.11.0`) and oxfmt 0.79 (`>=0.67.0 <0.69.0 || ^0.74.0 || ^0.78.0 || ^0.79.0`) as peers. The current consumer profile is verified with agentlint 0.10.0, oxlint 1.94.0, oxlint-tsgolint 7.0.2007, oxfmt 0.79.0, Vite Plus 1.7.0 and Vitest 5.1.0.

### Patch Changes

- [#106](https://github.com/aurelienbobenrieth/harness/pull/106) [`ef6851d`](https://github.com/aurelienbobenrieth/harness/commit/ef6851d11c0d7415d3e21d07743bf0eeb0da89a2) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Update runtime dependencies to `@oxlint/plugins` 1.94.0, `oxc-parser` 0.159.0 and `postcss` 8.5.33.

## 0.2.3

### Patch Changes

- [#99](https://github.com/aurelienbobenrieth/harness/pull/99) [`d46650d`](https://github.com/aurelienbobenrieth/harness/commit/d46650d2662b4a849cb8530218640c09e2c8c0a4) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Rewrite the README: claim headings in the promised order (install and first command before reference), install commands where they were missing, and rule and preset counts corrected against the registered exports.

## 0.2.2

### Patch Changes

- [#97](https://github.com/aurelienbobenrieth/harness/pull/97) [`754d98c`](https://github.com/aurelienbobenrieth/harness/commit/754d98c10480b77c654c88a412636d7ba80cffea) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Accept agentlint 0.9 (`>=0.3.0 <0.10.0`) and oxfmt 0.78 (`>=0.67.0 <0.69.0 || ^0.74.0 || ^0.78.0`) as peers. Update runtime dependencies to `@oxlint/plugins` 1.93.0, `graphql` 17.1.0 and `parse5` 8.1.1. The current consumer profile is verified with agentlint 0.9.1, oxlint 1.93.0, oxlint-tsgolint 7.0.2006, oxfmt 0.78.0, Vite Plus 1.5.1 and Vitest 5.1.0.

## 0.2.1

### Patch Changes

- [#95](https://github.com/aurelienbobenrieth/harness/pull/95) [`c90c05c`](https://github.com/aurelienbobenrieth/harness/commit/c90c05c647072e0f3276d951635499cfcda4976a) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Update runtime dependencies to `@oxlint/plugins` 1.91.0, `oxc-parser` 0.157.0 and `postcss` 8.5.32.

## 0.2.0

### Minor Changes

- [#92](https://github.com/aurelienbobenrieth/harness/pull/92) [`0621814`](https://github.com/aurelienbobenrieth/harness/commit/0621814cb10243be6f770408b4fd114498c75a41) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - New `conversion-keeps-failure` (strict and starter preset): a `mapError`, `orElseFail`, `catch` or `tryPromise` handler that replaces a failure without reading it reports for review, so an outage does not leave only an empty error behind. It stays silent when the handler reads the failure, when a `tapError`-style step saw it first, and when the source only says a value was absent or input did not decode.

  New `refusal-reason-reaches-reader` (strict and starter preset): an RPC or HTTP API error carrying a `reason` that no runtime file in the checkout tells apart reports for review, so a refusal the user could act on does not end as a generic "retry". It stays silent for an error that sends its own `message`, and for a checkout where no wire error is read at all. `transaction-no-network` no longer reads folders starting with a dot, such as generated bundles.

  Replace the three lexical rules with one that follows code across files.

  - Removed `layer-identity`, `resilience-policy` and `prefer-schema-contracts`: an audit on two applications and the Effect repositories found no true positive for a detector that sees one file and no types (domain types are the oxlint rule `effect/schema-domain-types`; failure and runtime rules live in `@aurelienbbn/oxlint-plugin-effect`).
  - New `transaction-no-network` (strict and starter preset): a database transaction (`sql.withTransaction`, `effect.pipe(…, sql.withTransaction)`, Drizzle/Knex/TypeORM `db.transaction(fn)`, Prisma `$transaction(fn)`, Kysely `transaction().execute(fn)`) whose work reaches `fetch`, an HTTP client or a service whose layer calls one reports on the opener, with the path. Reach follows imports and re-exports inside the workspace member and skips test code. `defineTransactionNoNetwork({ openers, curriedOpeners, networkModules, networkServices })` names project openers and network services that cannot be inferred. The finding's evidence carries a digest of every declaration on the path, so an acceptance reopens when a reached file changes.
  - New dependency `oxc-parser` (syntax only, read lazily).

## 0.1.5

### Patch Changes

- [#75](https://github.com/aurelienbobenrieth/harness/pull/75) [`666c4cc`](https://github.com/aurelienbobenrieth/harness/commit/666c4cc20f6e9f350a1a0df7259521e988be9d4e) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Update runtime dependencies to `@oxlint/plugins` 1.88.0, `oxc-parser` 0.154.0, `postcss` 8.5.30 and `smol-toml` 1.9.1. Accept agentlint 0.8 alongside the existing supported engine versions (`>=0.3.0 <0.9.0`). Keep baseline tools pinned and exercise the current consumer profile with agentlint 0.8.0, oxlint 1.88.0, oxlint-tsgolint 7.0.2004, Vitest 5.0.4 and Stylelint 17.16.0.

## 0.1.4

### Patch Changes

- [#67](https://github.com/aurelienbobenrieth/harness/pull/67) [`b8a59d5`](https://github.com/aurelienbobenrieth/harness/commit/b8a59d5f28c0f63cbbf8afddd928977489a40613) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Extend the declared agentlint peer range to >=0.3.0 <0.8.0 and exercise the published 0.7.0 engine in the current packed-consumer compatibility profile. Keep development and the baseline consumer on 0.3.0.

## 0.1.3

### Patch Changes

- [#45](https://github.com/aurelienbobenrieth/harness/pull/45) [`d88074c`](https://github.com/aurelienbobenrieth/harness/commit/d88074c85ff18543527be6d1fd7d798c4b26b7fb) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - docs: the README states the agentlint peer range the package declares, `>=0.3.0 <0.5.0`.

## 0.1.2

### Patch Changes

- [#41](https://github.com/aurelienbobenrieth/harness/pull/41) [`d073fdc`](https://github.com/aurelienbobenrieth/harness/commit/d073fdc61bc9cfc9d0cbded23286fa82af00f685) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - The agentlint plugins accept `@aurelienbbn/agentlint` 0.4 as a peer (`>=0.3.0 <0.5.0`), whose TSX grammar parses a `&` inside a JSX string attribute such as Tailwind's `className="[&_svg]:size-4"`. The compatibility `current` profile now tests agentlint 0.4.0.

## 0.1.1

### Patch Changes

- [#21](https://github.com/aurelienbobenrieth/harness/pull/21) [`f553d48`](https://github.com/aurelienbobenrieth/harness/commit/f553d4874fc4c6d611b80b93136c718910856d17) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Publish npm keywords, homepage, author, the changelog, and README badges.

## 0.1.0

### Minor Changes

- [#3](https://github.com/aurelienbobenrieth/harness/pull/3) [`29c77ff`](https://github.com/aurelienbobenrieth/harness/commit/29c77ff01858c38542be00cdfda0c9c4b96c5cbe) Thanks [@aurelienbobenrieth](https://github.com/aurelienbobenrieth)! - Initial release. 3 agentlint reviews for Effect: Schema-owned contracts, bounded retries, layers built once.
