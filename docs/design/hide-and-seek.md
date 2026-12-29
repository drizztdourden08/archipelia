<!-- @layer docs @kind doc -->
# Hide and seek, and the live channel

Item I-266. Protocol 2 gains a third kind of play, `seek`, and two channels any lobby of a
game can use: pictures and live frames. The game owns its rules (the growing picture, the
clues, the found test). The server owns what must be fair: roles, rounds, secret places, the
found claims, the score and who receives what. It follows the race (I-264) and the worlds
(I-265).

## The lobby

A game opens a seek lobby with `lobby.open` and the kind `{ play: 'seek', room: 'self' }`. A
seek lobby runs only on a `self` room. A member of a seek lobby declares `rounds.v1`,
`place.secret.v1` and `seek.v1`. A member who also declares `live.v1` receives live frames, and
one who declares `picture.v1` receives pictures. A member may send an `identity` key in `hello`
as in a race; then every round message is signed with a counter, as race messages are.

The lobby is `open` between rounds and `running` during one. A player joins only while it is
`open`. The score runs for as long as the lobby lives; the host's game decides when the evening
is over and closes the lobby.

## Messages

Client to server. Every one carries `seq`, and `counter` and `sig` when the member has a key.

- `round.begin` (host): `hiders` (optional), `hideMs`, `seekMs` (optional, no limit without it).
- `round.end` (host): ends the seeking, or closes a round that waits for reveals.
- `place.commit` (hider): `round`, `commitment`.
- `place.reveal` (hider): `round`, `place`, `salt`.
- `seek.found` (seeker): `round`, `hider`, `place` (optional).
- `seek.answer` (hider): `round`, `seeker`, `found`.
- `picture.send` (any member): `mime`, `data`, `width` and `height` (optional).
- `live.send` (any member): `data`, `place` (optional).

Server to client.

- `round.state`: the round number, its phase, the hiders, the seekers, the moments
  (`startedAt`, `hideEndsAt`, `seekEndsAt`), who committed and the claims. Never a place.
- `round.results`: each hider with the verdict and the revealed place, each find, and the points
  of the round and the running total per member.
- `picture.show`: `from`, `at` and the picture as sent.
- `live.frame`: `from`, `data` and `place` when the sender named one.

## Roles and phases

`round.begin` names the hiders. Without a list the server rotates: the next player in join order
after the first hider of the last round hides, alone. The first round starts with the first
player in join order, so the host hides first. Every other approved player is a seeker.
A round needs at least one hider and one seeker. A player who joins later watches until the
next round.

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
   claim is in, the round stays in revealing even if a hider then denies one. The host's
   `round.end` is refused while hiding.
3. `revealing`. Every hider who committed sends `place.reveal`. The last good reveal closes the
   round. The host's `round.end` closes it too, and a hider who did not reveal is marked so.
4. `over`. The server sends `round.results`, adds the points to the score and opens the lobby.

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
the new moment. The hider answers with `seek.answer`. At the close a claim counts when:

- the hider revealed and the claim's place is the revealed place, or
- the hider answered yes, or
- the hider committed and never revealed (the claim counts against a hider who hides the truth).

`round.state` shows each claim as `claimed`, `confirmed` or `denied`, never its place.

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
the same. A frame without a place has no place filter.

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

## The world

A seek world declares a play `seek` on the room `self`, with its options as any other play. The
server reads three toggle options by name from the filled setup: `seekersSeeSeekers`,
`hidersSeeSeekers` and `seekersSeeHiders`. A world that leaves one out gets the default above.
Every other option is the game's own, passed to every member in `lobby.setup`.

## Limits

| What | Limit |
|---|---|
| Hiders named in `round.begin` | 8 |
| Hiding or seeking time | one day |
| Place | 256 characters |
| Salt | 16 to 128 characters |
| Picture | 20480 bytes, ten a second |
| Live frame | 512 bytes, 30 a second |
| Live place key | 64 characters |

## Out of scope here

The kept event list for co-op progress, coalescing of frames of a kind, a deadline for reveals,
a game end message, and seek in the fake server of the testing kit.
