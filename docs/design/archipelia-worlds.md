<!-- @layer docs @kind doc -->
# Archipelia worlds

Item I-265. A game sets up its server with a declaration, not with code. This page is the
package format and the two Archipelago race forms. It follows the owner's decisions of
2026-12-29 (decision 1, both race forms, and decision 4, a world package).

## The package

An Archipelia world is a folder, like an apworld. It holds one file, `archipelia.world.json`.
The file is pure data. Archipelia reads it, checks it and never runs anything from it.

The server keeps installed worlds in its `worlds` data folder, one folder per world. It reads
them when a game opens a lobby. A file that fails the check is logged and skipped.

The file has these parts.

- `format`: the format version, today `1`.
- `game`: the game id (the same id the game sends in `hello` and in the setup), a name and the
  game version the declaration was written for.
- `protocol`: the lobby protocol versions and capabilities the game speaks.
- `plays`: one entry per play the game supports. Each names the play (`together` or `race`),
  the rooms it runs on (`self`, `archipelago`, `game`) and its report fields. A race entry that
  runs on `archipelago` names the race forms it supports and what finishing means. A world with no
  apworld may also list its options here.
- `facts`: the facts a setup must carry, such as a ROM hash. Name and label only.
- `archipelago`: present when a play runs on an Archipelago room. It names the apworld's game.
- `apworld`: the folder and version of the game's apworld. A world that names one lists no options.
- `data` and `builds`: the sealed setup block the game may send, and where its list of official
  builds lives. Both are optional.

An option has a name, a label, a kind and a default. The kinds are `toggle`, `choice`, `range`,
`text`, `set` and `dict`. A choice or a set lists its allowed values. A dict holds a JSON object. A range has a minimum, a maximum
and a step. A text has a maximum length. The default must be one of the allowed values.

A report field has an index, a label and a kind (`count`, `percent`, `time`, `text`). The index
says which of the progress numbers of a `race.report` it labels, so it stays below 8.

The schema is `ARCHIPELIA_WORLD_SCHEMA` in `@drizztdourden08/archipelia-lobby-protocol`.
`checkWorld` runs the schema, then the rules a schema cannot say: option names are unique, every
default is allowed, report indexes are unique, forms appear only on a race on `archipelago`, and a
world that names its apworld lists no options.

## Options from the apworld

The options change with each world version, so nobody lists them by hand. The server reads
`data/options.json` from the installed apworld, either `custom_worlds/<folder>.apworld` or the
unpacked `worlds/<folder>` folder of the active engine. It reads it only when the `world_version`
of `archipelago.json` equals the version the world names.

Each row gives a key, a type, a default and, for a choice or a range, what it allows. The types are
`toggle`, `choice`, `range`, `text` and `dict`. Any other type is left out. A `dict`, such as the
`pre_rolled` block the app writes, is a JSON object of at most 262144 bytes. `apworldOptions` and `withApworldOptions` in the protocol package turn the file into
the options of the race plays.

## A setup checked against its world

When a game sends `lobby.open`, the server looks up the world of `setup.game.id`.

- With a world installed, the play and room must be one of its plays. Every option the setup
  sends must be declared and hold an allowed value. The race form is checked the same way and
  defaults to the first form the world lists. A refused setup answers `setup-refused` with the
  reason.
- Options listed in the declaration are filled with their defaults when left out. Options from an
  apworld are not, except a `dict`: a setup carries at most 64, and Archipelago applies its own defaults.
- When the named apworld is not installed, a race on `archipelago` is refused. A `self` race keeps
  the options as sent.
- With no world installed, the setup is kept as it was sent, as before this item. A race on
  `archipelago` is the exception: it needs the world to build the player file, so it is refused.

The checked setup is what the lobby stores and what `lobby.setup` gives every member. `fitSetup`
is in the protocol package, so a client can draw and check the same options before it opens.

## Racing on Archipelago

A race lobby with room `archipelago` reads its form from `setup.form`.

- `own-copy`: every racer gets their own copy of the same multiworld. The server draws one seed
  and runs one Archipelago room per racer with that seed and the same player file. Every room has
  one slot with the same name, so the worlds are the same and nobody sees another racer's items.
- `shared`: one Archipelago room with one slot per racer, all built from the same player file.
  The racers race in the same multiworld.

The player file is built from the setup's options: the slot name, the apworld game and the
options under the game's name. A `dict` option is written there as a mapping. The seed is a setting of the race, `setup.seed`, not an option of
the world. It is the seed of the run, and an empty or missing value means a random seed. An own copy
always generates without Archipelago's race mode, because race mode draws from a secure random
source and the copies would differ.

The rooms are started when the host sends `race.begin`. The lobby goes to `generating`, the server
runs each room through the existing lobby runner, and every racer gets `lobby.started` with the
address of their own room and their slot. Then the countdown starts as on a `self` room. If a room
fails, the lobby fails and the rooms already started are stopped.

The standings come from the rooms. The server follows each room's log with the same tally the
run history uses. Progress value 0 is the slot's checked locations. A goal is the finish, and the
racer's time is the goal time less the start moment. In such a race a client sends only `ready`,
`started`, `paused` and `forfeit` reports; `progress` and `finished` come from the room. A late
join is not offered on an Archipelago race, since a late racer would have no room.

## Relic of the Past, the first world

`packages/lobby-protocol/fixtures/worlds/relic-of-the-past.world.json` is a first draft. It offers
a race on `self` and on `archipelago` in both forms and names the apworld `relic_of_the_past`
`0.5.0`. `relic-of-the-past.options.json` beside it is a small sample of that apworld's options for
the tests. The RotP lead owns the real declaration.

## Out of scope here

Rooms of kind `game`, the live channel and the run log check are later items. The fake race server
in the protocol testing kit does not check setups against a world yet.
