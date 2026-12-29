<!-- @layer docs @kind doc -->
# Hide and seek, and the live channel

Item I-266. Protocol 2 gains a third kind of play, `seek`, and four channels any lobby of a
game can use: pictures, live frames, relayed messages and the event table. The game owns its rules (the growing picture, the
clues, the found test). The server owns what must be fair: roles, rounds, secret places, the
found claims, the score and who receives what. It follows the race (I-264) and the worlds
(I-265).

## The lobby

A game opens a seek lobby with `lobby.open` and the kind `{ play: 'seek', room: 'self' }`. A
seek lobby runs only on a `self` room. A member of a seek lobby declares `rounds.v1`,
`place.secret.v1` and `seek.v1`. A member who also declares `live.v1` receives live frames, and
one who declares `picture.v1` receives pictures. A member who declares `relay.v1` receives
relayed messages, and one who declares `events.v1` uses the event table. A member may send an `identity` key in `hello`
as in a race; then every round message is signed with a counter, as race messages are.

In a seek lobby the name is the identity, so two players may not share one. A join, or a resume
with a new name, whose name another player of the lobby already uses is refused with
`name-taken` and the connection closes. Names are compared trimmed and without case. A player
who was refused or removed frees the name.

The lobby is `open` between rounds and `running` during one. A player joins only while it is
`open`. The score runs for as long as the lobby lives; the host's game decides when the evening
is over and closes the lobby.

## Messages

Client to server. Every one carries `seq`, and `counter` and `sig` when the member has a key.

- `round.begin` (host): `hiders` (optional), `hideMs`, `seekMs` (optional, no limit without it).
- `round.end` (host): ends the seeking, or closes a round that is hiding or waits for reveals.
- `place.commit` (hider): `round`, `commitment`.
- `place.reveal` (hider): `round`, `place`, `salt`.
- `place.seal` (hider, sealed mode): `round`, `place`, `x`, `y` and `done` (optional).
- `seek.found` (seeker): `round`, `hider`, `place`, `x` and `y` (optional).
- `seek.answer` (hider): `round`, `seeker`, `found`.
- `picture.send` (any member): `mime`, `data`, `width` and `height` (optional).
- `live.send` (any member): `data`, `place` (optional).
- `relay.send` (any member): `data`, `to` (optional).
- `event.append` (any member): `kind`, `body`.
- `table.keeper` (host): `keeper` (optional), `kinds`.

Server to client.

- `round.state`: the round number, its phase, the hiders, the seekers, the moments
  (`startedAt`, `hideEndsAt`, `seekEndsAt`), who committed and the claims. Never a place.
- `round.results`: each hider with the verdict and the revealed place, each find, and the points
  of the round and the running total per member.
- `picture.show`: `from`, `at` and the picture as sent.
- `live.frame`: `from`, `data` and `place` when the sender named one.
- `place.found` (sealed mode, to the finder only): `round`, `hider`, `place`.
- `relay.message`: `from`, `data` and `to` when the sender named one player.
- `event.entry`: one event with its `number`, `from`, `at`, `kind` and `body`.
- `event.table`: a page of the kept events, `entries` and `done`.
- `table.state`: the `keeper`, the `kinds` the keeper owns and the `count` of events.

## Roles and phases

`round.begin` names the hiders. Without a list the server rotates: the next player in join order
after the first hider of the last round hides, alone. The first round starts with the first
player in join order, so the host hides first. Every other approved player is a seeker.
Only players who are connected take part: rotation skips the others, and a named hider who is not
connected is refused. A round needs at least one hider and one seeker. A player who joins later
watches until the next round.

A round has four phases. The server keeps the moments and works out the phase from its clock
on every message, and every client can show the same clock with `time.ping`. Two timers, at
`hideEndsAt` and `seekEndsAt`, only make the server send the new `round.state` when nobody
speaks. When the phase moves, every player gets the new `round.state`; a refused message moves
nothing else. A player who joins or comes back gets the current `round.state`, or the last
`round.results` between rounds.

1. `hiding`, until `hideEndsAt`. Hiders commit their place. A hider may commit again while
   hiding, since the hider still moves. A hider with no commitment at the end is out of the round.
2. `seeking`, until `seekEndsAt`, until every seeker has an open claim on every hider who
   committed, or until the host sends `round.end`. Seekers claim and hiders answer. Once every
   claim is in, the round stays in revealing even if a hider then denies one. A seeker who is not
   connected is not waited for. While every seeker is away, the round waits.
3. `revealing`. Every hider who committed sends `place.reveal`. The last good reveal closes the
   round. The host's `round.end` closes it too, and a hider who did not reveal is marked so.
4. `over`. The server sends `round.results`, adds the points to the score and opens the lobby.

The host's `round.end` during hiding closes the round at once. A hider who has not sealed or
committed is `absent`. The usual point rule applies.

## Leaving a round

A member who leaves, is refused or is removed is taken out of the running round. A seeker goes
with its claims. A hider loses its commitment and place and counts as `absent`. If no hider is
left during hiding, hiding ends and the round goes on to close. A member who only loses the
connection stays in the round and may come back. It is not waited for as a seeker. A hider who
lost the connection still has until the end of hiding.

## The secret place

A place is an opaque text the game builds, at most 256 characters, such as a map, a screen and
a tile. The server never needs to read it. The commitment is the SHA-256 hex of a canonical JSON
text, built by `placeCommitmentOf` in the protocol package, the same recipe style as
`rangesProofOf`:

```text
sha256hex(canonicalJson({ context: 'archipelia-lobby/2', type: 'place.commit', round, member, place, salt }))
```

The salt is a random text of 16 to 128 characters the hider's game draws and keeps. It stops
anybody from trying every place against the commitment. The round and the member id stop a
commitment from being replayed in another round or by another player. At the reveal the server
builds the same text and compares. A reveal that does not match is refused with
`reveal-mismatch`; the hider may send the right one until the round closes. Nobody can change
the place after hiding, and the server learns it only at the reveal.

## Found claims

A seeker sends `seek.found` when its game says the hider is found, with the place it found the
hider at when the game knows it. A new claim on the same hider replaces the old one and takes
the new moment. A confirmed claim is the exception: it stays, and a later claim by the same
seeker on the same hider changes nothing. A seeker may claim once every 2 seconds
(`CLAIM_MIN_INTERVAL_MS`). A claim sooner than that is refused with `too-soon`, which is not
fatal. It has its own code so a game can tell it from a wrong phase and try again. The hider answers with `seek.answer`. At the close a claim counts when:

- the hider revealed and the claim's place is the revealed place, or
- the hider answered yes, or
- the hider committed and never revealed (the claim counts against a hider who hides the truth).

`round.state` shows each claim as `claimed`, `confirmed` or `denied`, never its place.

## Sealed places

A world picks one of two modes with the setup option `placeMode`: `commit` (the default) or
`seal`. The mode is fixed when the round begins. In sealed mode the hider sends `place.seal`
with the place itself, and only the server keeps it. A hider may seal again while hiding. When
a seeker claims a find, the server judges it at once. The claimed place text must equal the
sealed one: a claim without a place or with another place is denied.

A seal with `done` set says the hider is ready. When every hider in the round is done, hiding
ends at once: `hideEndsAt` becomes now, the seeking keeps its full length and `round.state` goes
out. The last seal of a hider decides whether it is done.

With the setup option `hiderMoves` (default off) a hider who sealed may also seal while seeking.
The new place replaces the old one. Claims already judged keep their verdict.

A place may carry the numbers `x` and `y`. With the setup option `findRange` (a number, none by
default), and both the sealed place and the claim carrying `x` and `y`, a find needs the same
place text and a Chebyshev distance of at most `findRange`. That is the larger of the two
differences, so the range is a square. A sealed place with `x` and `y` denies a claim without
them. A sealed place without coordinates is judged by the place text alone. Only the finder of a confirmed claim gets `place.found` with the place. `seek.answer`,
`place.commit` and `place.reveal` are refused in a sealed round, and `place.seal` in a commitment
round, with `round-phase`. The round closes as soon as every claim is confirmed, since every
place is already known, and `round.results` shows every place to everyone as in commitment mode.

The trade-off: commitment mode never shows the place to the server before the reveal, but it
trusts each hider to answer claims and to reveal, and a hider who stays silent only loses points.
Sealed mode needs no answer and no reveal, and a seeker can never learn a place it did not find,
but the server sees every place and the judge is only equality and range, so a game whose finds
need another test stays on commitment mode.

## Points

One rule, kept in one file. For each hider, the seekers who found them are ranked by the moment
of their claim. The first gets as many points as there are seekers, the next one less, and so
on, never below one. A hider who revealed gets one point per seeker who did not find them. A
hider who never revealed, or never committed, gets none.

## Pictures

`picture.send` carries a small image as base64: PNG, JPEG or WebP, at most 20 KB of bytes
(`PICTURE_MAX_BYTES`), at most ten a second (`PICTURE_MIN_INTERVAL_MS`). The server passes it on
to every other approved member who declared `picture.v1` and keeps nothing. A picture that comes
too soon is dropped. Pictures work in seek and together lobbies.

## The live channel

`live.send` carries a small frame as base64, at most 512 bytes (`LIVE_FRAME_MAX_BYTES`), at most
30 a second per member (`LIVE_FRAMES_PER_SECOND`). The server keeps no frame: it reads the
lobby, picks the receivers and passes the frame on. A frame over the rate is dropped without an
answer, so a fast sender is not flooded with errors. Live frames work in seek and together
lobbies, which is live co-op. Any member still in the lobby may send; only approved members who
declared `live.v1` receive. The server forgets the rate and the last place of a member when the
connection drops.

A frame may name a place, an opaque key of at most 64 characters. The server remembers the last
place each member named. A frame that names a place reaches only members whose last place is
the same. A frame without a place has no place filter. During a seek round a sender may change its place
once every 2 seconds
(`PLACE_CHANGE_MIN_INTERVAL_MS`). A frame with a new place sooner than that is dropped without an
answer. A frame with the same place as the last one is not limited by this. Together lobbies and
the time between rounds have no such limit.

Then the role decides, in a seek lobby during a round.

- A seeker's frame reaches the other seekers when `seekersSeeSeekers` is on (default on).
- A seeker's frame reaches the hiders when `hidersSeeSeekers` is on (default off).
- A hider's frame reaches the seekers only while seeking or revealing, only when it names a
  place, and only when `seekersSeeHiders` is on (default on). So a seeker sees the hider only
  in the same place, and never during the hiding.
- A hider's frame reaches the other hiders.
- A player with no role in the round receives as a seeker does, and its frames reach nobody.

Outside a round, and in a together lobby, every member receives every frame, with the place
filter only.

## Relayed messages

`relay.send` carries an opaque message as base64, at most 48 KB of bytes (`RELAY_MAX_BYTES`), to
one player named by `to` or to every other player. It is the general path for what a game sends
once, such as a clue or a snapshot; pictures stay on their own message because their receivers
show them. The server keeps nothing. It passes the message to every approved member who
declared `relay.v1`, without a role filter. Each sender has a byte budget of 32 KB a second
(`RELAY_BYTES_PER_SECOND`) with a burst of one full message (`RELAY_BURST_BYTES`). A message over
the budget is dropped without an answer, as a live frame over the rate is. A `to` that names the
sender or nobody in the lobby is refused with `bad-message`; a target offline or without
`relay.v1` misses the message. Relayed messages work in seek and together lobbies. The server
forgets the budget of a member when the connection drops.

## The event table

The table is the lobby's own ordered list of events, for what every player must agree on, such
as co-op progress or who found whom. A member sends `event.append` with a `kind` of at most 64
characters and a JSON `body` of at most 16 KB as UTF-8 JSON. The server gives the event the next
`number`, adds `from` and `at`, keeps it and sends `event.entry` to every approved member who
declared `events.v1`, the sender included, so the sender learns the number. There is one order
for everybody: the order of the numbers.

One member is the keeper. Only the keeper may append an event of a kind the keeper owns; anyone
else gets `not-keeper`. The keeper is the host by default and owns every kind (`*`), so at first
only the host appends. The host changes it with `table.keeper`: `keeper` names an approved
player (without it the host keeps the table) and `kinds` lists the owned kinds, `*` for all, or
none so anyone appends anything. Every member then gets `table.state`. A keeper who leaves the
lobby hands the table back to the host until the host names another.

A member who joins, comes back or is approved gets `table.state` and the whole table in
`event.table` pages of at most 1024 events or 256 KB each; the last page has `done` set. A live
`event.entry` may come before the replay ends when a member takes over its own connection, so a
game keeps events by number. The table lives in the server's memory for as long as the lobby,
is forgotten when the lobby closes and is lost when the server restarts. A table past 10000
events or 4 MB refuses new events with `table-full`. The table works in seek and together lobbies.

## The world

A seek world declares a play `seek` on the room `self`, with its options as any other play. The
server reads three toggle options by name from the filled setup: `seekersSeeSeekers`,
`hidersSeeSeekers` and `seekersSeeHiders`, the choice option `placeMode` (`commit` or
`seal`), the toggle `hiderMoves` and the range `findRange`. A world that leaves one out gets the default above.
Every other option is the game's own, passed to every member in `lobby.setup`.

## Limits

| What | Limit |
|---|---|
| Hiders named in `round.begin` | 8 |
| Hiding or seeking time | one day |
| Place | 256 characters |
| Claims | one every 2 seconds per seeker |
| Live place change | one every 2 seconds per sender, during a round |
| Salt | 16 to 128 characters |
| Picture | 20480 bytes, ten a second |
| Live frame | 512 bytes, 30 a second |
| Live place key | 64 characters |
| Relayed message | 49152 bytes, 32768 bytes a second per sender |
| Event kind | 64 characters |
| Event body | 16384 bytes of JSON |
| Event table | 10000 events, 4 MB |
| Replay page | 1024 events, 256 KB |

## Out of scope here

A rate limit on events, a table kept across a server restart, coalescing of frames of a kind, a deadline for reveals,
a game end message, and seek in the fake server of the testing kit.
