# Release history

## 3.1.1 - 2026-12-16

- Publishes to npm with OIDC trusted publishing (no code changes).

## 3.1.0 - 2026-12-16

### Added

- Named exports in ESM: `import matter, { read, stringify, test, language } from '@11ty/gray-matter'` ([#28](https://github.com/11ty/gray-matter/issues/28)).

### Fixed

- Invalid front matter now throws every time, instead of only before it was cached ([#21](https://github.com/11ty/gray-matter/issues/21)).
- Cached results now include `matter`, `language` and `stringify()` ([#9](https://github.com/11ty/gray-matter/issues/9), [#20](https://github.com/11ty/gray-matter/pull/20)).
- `matter.stringify()` keeps the original language when called more than once with the same string.

## 3.0.0 - 2026-07-29

### Breaking changes

- Upgrades `js-yaml` from v4 to v5 ([#17](https://github.com/11ty/gray-matter/pull/17)), which changes YAML parsing:

| Input | `js-yaml@4` | `js-yaml@5` |
| --- | --- | --- |
| `a: 2020-01-02` | `Date` | `'2020-01-02'` |
| `<<: *anchor` | merged | literal `'<<'` key |
| `!!binary`, `!!set`, `!!omap` | parsed | throws |
| `? [1,2]` complex key | `'1,2'` | throws |
| `load('')` | `undefined` | throws |

## 2.1.0 - 2026-06-16

- Upgrades `js-yaml` to v4.2.

## 2.0.2 - 2026-04-20

- Removes the `kind-of` and `strip-bom-string` dependencies.

## 2.0.1 - 2025-11-14

- Upgrades `js-yaml` to v4.1.1 to fix a prototype pollution issue.

## 2.0.0 - 2025-07-02

### Breaking changes

- Now requires Node.js v11 or higher.
- Upgrades `js-yaml` from v3 to v4.
- Removes the default `javascript` engine, which used `eval`.
- Removes the `coffee`, `coffeescript` and `cson` language aliases.
- `file.orig` is now a `Uint8Array` instead of a Node.js `Buffer`.

## 1.0.0 - 2025-05-12

- First release as `@11ty/gray-matter`, forked from `gray-matter` v4.0.3.

## Upstream `gray-matter` releases

### 4.0.0 - 2018-04-01

#### Breaking changes

- Now requires node v4 or higher. 


### 3.0.0 - 2017-06-30

#### Breaking changes

- `toml`, `coffee` and `cson` are no longer supported by default. Please see [`options.engines`](README.md#optionsengines) and the [examples](./examples) to learn how to add engines.

#### Added

- Support for [excerpts](README.md#optionsexcerpt).
- The returned object now has non-enumerable `matter` and `stringify` properties.

#### Changed

- Refactored engines (parsers), so that it's easier to add parsers and stringifiers.
- `options.parsers` was renamed to [`options.engines`](README.md#optionsengines)
