<!-- @layer docs @kind doc -->
# Archipelia in the terminal

`archipelia-server` runs a whole Archipelago multiworld from a shell. It runs the lobby server,
and it is also the command line that manages it: engine, games, lobbies, players, rooms, logs
and files. You can use it over SSH on a headless Linux machine, with no desktop and no window.

This guide covers install, the two ways to reach a server, the one-file setup command `up`,
every command by hand, and what to do when something fails. The settings of the server itself
(ports, network, TLS, the sandbox) are in `apps/desktop/server/README.md`.

## Install

Pick one. All three put the same `archipelia-server` program on the machine.

### Tarball

Download `archipelia-server-linux-x64.tar.gz` from the latest release. It carries its own
Node, so the machine needs nothing else.

```sh
tar -xzf archipelia-server-linux-x64.tar.gz -C /opt
/opt/archipelia/bin/archipelia-server --user-data=/srv/archipelia start
```

Without `--user-data`, the data folder is `BROCK_DATA_DIR`, else `STATE_DIRECTORY`, else
`./.user-data` in the current folder. Use the same folder for every command you run on this
machine, or the CLI will not find the server's token.

### Debian or Ubuntu package

Download `archipelia-server_<version>_amd64.deb` from the release and install it.

```sh
sudo apt install ./archipelia-server_<version>_amd64.deb
```

The package:

- installs the program in `/opt/archipelia` and links `/usr/local/bin/archipelia-server`
- makes the system user `archipelia`, with its data in `/var/lib/archipelia`
- writes `/etc/archipelia/server.toml` once, with the defaults (an existing file is kept)
- installs, enables and starts the systemd service `archipelia`

Check and manage the service as usual.

```sh
systemctl status archipelia
journalctl -u archipelia -f
sudo systemctl restart archipelia
```

The data folder belongs to the `archipelia` user. Run the CLI as that user, with the folder
named, so it reads the right token:

```sh
sudo -u archipelia archipelia-server --user-data=/var/lib/archipelia status
```

The examples below leave `--user-data` out. Add it, or export `BROCK_DATA_DIR=/var/lib/archipelia`
in your shell first.

### Docker

`docker/compose.yaml` is the example. The image keeps its data in the `/data` volume and
publishes the lobby port 38290 and the room ports 38281 to 38290. Each running room takes one
of those ports, so publish a wider range to run more rooms at once.

```sh
docker compose up -d
docker compose exec archipelia-server /opt/archipelia/bin/archipelia-server status
```

Run every CLI command through `docker compose exec archipelia-server /opt/archipelia/bin/archipelia-server`.
The sandbox needs the extra options the example sets, described in the server README.

Inside a container the server only sees its container address, such as 172.17.0.2, which no
other machine can reach. Set `ARCHIPELIA_PUBLIC_HOST` to the LAN or public address of the
machine that runs Docker. The room address, the lobby and every `join` then use it.

The example sets `ARCHIPELIA_NETWORK: "off"`, so only the machine itself can reach the server.
For players on other machines, set it to `lan` (or `lan-and-internet`) along with
`ARCHIPELIA_PUBLIC_HOST`.

## Start the server

```sh
archipelia-server start
```

`start` is the default, so `archipelia-server` alone does the same. With the package or Docker
the service starts it for you. The first start makes the admin token, makes a self-signed
certificate and, when no engine is installed, installs the default one. Check it:

```sh
archipelia-server status
archipelia-server health
```

`status` shows the data folder, the configuration file, the port, the health, the token file,
the certificate fingerprint and the engine. `health` prints a line and exits 0 when the running
server is healthy, which suits a monitor.

## Local and remote use

By default a command acts on the server on this machine. It reads the admin token from the
data folder and connects to `127.0.0.1`. You never type the token.

To manage a server from another machine, save it once as a remote, then add `--server <name>`
to any command.

On the server, read the two things you need:

```sh
archipelia-server status      # the line "TLS: self-signed, SHA-256 fingerprint <pin>" is the pin
archipelia-server token       # prints the path of the admin token file
```

Copy the token file to your own machine, for example with `scp`. Then, on your machine:

```sh
archipelia-server remote add home wss://play.example.net:38290 \
  --pin <sha256> --token-file ./admin.token
archipelia-server remote list
archipelia-server --server home status
archipelia-server remote remove home
```

Use `wss://` for any server that is not on your own machine. The pin is the SHA-256 fingerprint
of the server certificate, so a self-signed certificate is trusted without a certificate
authority. `remote add` copies the token to a private file of its own and the saved remote
keeps that copy. Treat the token like a password. It gives full control of the server.

A command that needs a running server says so when none answers. A few commands (`engine`,
`games list`) fall back to the data folder directly when no server runs on this machine. They
never do so for a remote.

## The engine

The engine is the Archipelago install that generates and hosts games.

```sh
archipelia-server engine list
archipelia-server engine install 0.6.8
archipelia-server engine install 0.6.8 --python 3.12
archipelia-server engine switch <id>
archipelia-server engine remove <id>
```

`engine list` shows the installed engines (the active one is marked `*`) and the versions on
offer. `engine install` downloads Python and Archipelago, checks them and makes the result the
active engine. It prints progress lines while it works. The ids for `switch` and `remove` come
from `engine list`.

## Games

A game is an apworld. Install the ones your players use.

```sh
archipelia-server games search zelda
archipelia-server games show <game>
archipelia-server games install <id>
archipelia-server games install <id> --version 1.2.0
archipelia-server games install ./custom.apworld
archipelia-server games install Clique
archipelia-server games list
archipelia-server games list --available
archipelia-server games remove <game>
archipelia-server games template <game> --name Ana --out ana.yaml
archipelia-server games check ana.yaml bob.yaml
```

- `games search` reads the catalog and the official games that ship with the engine. Add
  `--refresh` to read the catalog again.
- `games list` shows the installed games. Add `--available` to also list the official games that
  are not installed yet, marked `no` in the INSTALLED column.
- `games install` takes a catalog id, the id or the name of an official game, or an `.apworld`
  file. A name that matches more than one game is refused and the ids to choose from are listed.
  Official games need the engine installed first. A game from the community index can
  need extra Python packages. The command lists them and stops. Run it again with `--yes` to
  accept them.
- `games template` writes the player YAML of a game, ready to edit.
- `games check` checks player YAML files against the installed games and prints every problem
  with the file and the player.

## The multiworld file and `up`

`up` sets a whole multiworld up from one file. It is the shortest road from an empty server to a
running room. A commented example is in `docs/examples/multiworld.yaml`.

```sh
archipelia-server up multiworld.yaml --dry-run
archipelia-server up multiworld.yaml --start
```

### The file

YAML or JSON. Paths are relative to the folder of the file.

```yaml
lobby:
  name: Friday Night
  admission: approval
  seats: 2
engine: "0.6.8"
games:
  - apworld: a_link_to_the_past
  - apworld: hollow_knight
    version: "1.2.3"
  - file: worlds/my_game.apworld
players:
  - players/
  - extra/solo.yaml
options:
  spoiler: 3
  hintCost: 20
  releaseMode: goal
room: local:38281
```

| Key | Meaning |
| --- | --- |
| `lobby.name` | the lobby name. Required |
| `lobby.admission` | `open`, `approval` or `invite` |
| `lobby.seats` | open seats for players who join with the invite code, 0 to 64. It does not cap the lobby: `maxSlots` (16 by default, `lobby set <lobby> maxSlots=<n>`) is the limit on all slots, so `lobby show` still prints `maxSlots: 16` |
| `engine` | an Archipelago version, in quotes. Without it the active engine is used |
| `games` | a list of `{ apworld, version }` (a catalog id, version optional) or `{ file }` (an `.apworld` file) |
| `players` | a list of player YAML files or folders of them. A file may hold several players |
| `options.spoiler` | 0 to 3, or `true` for 3 |
| `options.race`, `options.progressionBalancing` | `true` or `false` |
| `options.hintCost` | percent of the locations, 0 to 100 |
| `options.releaseMode`, `options.collectMode` | `disabled`, `enabled`, `auto`, `auto-enabled` or `goal` |
| `options.remainingMode` | `disabled`, `enabled` or `goal` |
| `room` | `local:<port>`, `archipelago-gg`, `archipelago-gg:<https url>` or `remote:<server id>` |

An unknown key or a bad value is refused with the path of the key and a plain message, for
example `options.hintCost is refused: hintCost must be a whole number from 0 to 100.` Nothing is
changed when the file is refused.

### What `up` does

It prints one line per step, as `step: message`.

1. Reads the file and every player file, and checks that each is valid YAML.
2. Makes sure the engine is installed and active. It installs the version when it is missing.
3. Installs the games that are not installed yet.
4. Checks every player YAML against the installed games (the same check as `games check`). A
   player with a problem stops the run before a lobby exists.
5. Makes the lobby with the lobby and option settings, then adds the players as host slots.
6. With `--start`, generates the multiworld, runs the room and prints the address.

The flags:

- `--dry-run` validates the file and the players and prints the plan, such as "would install
  hollow_knight". It changes nothing. When the plan installs a game, the player check waits
  for that game, and the dry run says so.
- `--start` runs the room when the setup is done and prints `The room is up. Players connect to
  <host>:<port>`.
- `--yes` allows reusing a lobby that already has the name. Without it, `up` refuses, so a
  second run never overwrites a lobby by accident. With it, the lobby is reused, its options
  are set again and its host slots are replaced by the ones in the file. `--yes` also accepts
  the extra Python packages of a community game.
- `--json` prints one JSON object per line, one per step, each with `step` and `message`.

The exit code is 0 when every step worked and 1 when one failed.

## Lobbies and players by hand

Everything `up` does can be done one command at a time. A lobby is named by its name or its id.

```sh
archipelia-server lobby create "Friday Night" --admission approval --seats 2
archipelia-server lobby list
archipelia-server lobby show "Friday Night"
archipelia-server lobby set "Friday Night" hintCost=20 releaseMode=goal room=local:38281
archipelia-server lobby invite "Friday Night"
archipelia-server lobby lock "Friday Night"
archipelia-server lobby unlock "Friday Night"
archipelia-server lobby rotate "Friday Night"
archipelia-server lobby close "Friday Night" --yes
```

`lobby create` also takes `--spoiler`, `--race`, `--hint-cost <n>`, `--release-mode <mode>`,
`--collect-mode <mode>` and `--remaining-mode <mode>`. `lobby set` takes `key=value` pairs.
`lobby invite` prints the invite code and the join token. `lobby rotate` makes a new token and
the old one stops working.

Players who are not you join with the invite. You add your own players as host slots:

```sh
archipelia-server players add "Friday Night" players/
archipelia-server players add "Friday Night" ana.yaml --as "Ana"
archipelia-server players list "Friday Night"
archipelia-server players approve "Friday Night" <member>
archipelia-server players refuse "Friday Night" <member> --reason "full"
archipelia-server players kick "Friday Night" <member> --reason "away"
archipelia-server players remove "Friday Night" <slot>
archipelia-server players yaml "Friday Night" <slot> --out slot.yaml
```

`players add` checks every file first and adds nothing when one fails. A folder adds every
`.yaml` and `.yml` file in it. `players list` shows the member ids that `approve`, `refuse` and
`kick` take.

Worlds that a joining player uploads wait for your consent when they are not in the catalog:

```sh
archipelia-server worlds list "Friday Night"
archipelia-server worlds allow "Friday Night" <game>
archipelia-server worlds deny "Friday Night" <game>
```

## The room

```sh
archipelia-server room start "Friday Night"
archipelia-server room address "Friday Night"
archipelia-server room send "Friday Night" "/hint Ana Hookshot"
archipelia-server room stop "Friday Night"
archipelia-server room resume "Friday Night"
```

`room start` generates the multiworld, hosts the room and prints the address players connect
to. `room stop` stops the room and keeps its progress. `room resume` starts it again from that
progress. `room send` sends one console line, such as `/release Ana` or `/send Ana Hookshot`.
`room send` also reaches a room hosted by the desktop app: pass `--user-data` with the app's
data folder, since its embedded server writes the same admin token.
Open the room port (38281 by default) in the firewall for players outside the machine.
Each room of a race takes the first free port from the room port up, so open a range for a
race with one room per racer.

## Logs, files and watching

```sh
archipelia-server room logs "Friday Night"
archipelia-server room logs "Friday Night" --follow
archipelia-server watch "Friday Night"
archipelia-server files list "Friday Night"
archipelia-server files get "Friday Night" zip
archipelia-server files get "Friday Night" spoiler --out spoiler.txt
archipelia-server files get "Friday Night" slot "Ana" --yes
```

- `room logs` shows the last lines of the room log. `--follow` keeps printing until Ctrl+C.
- `watch` prints one line for each change of the lobby (a join, a phase change, a slot state)
  until Ctrl+C or the lobby closes.
- `files list` shows the output files of the lobby with their kind, size and slot.
- `files get` downloads one: `zip`, `spoiler`, `log`, `save` or `slot` with a slot name. The
  default path is the file name in the current folder. `--out` picks another path and `--yes`
  allows overwriting. `files get --out` takes a file path, while `join --out` takes a folder.

## Players joining with `join`

A friend who has the invite code does not need a server. They run the same program on their own
machine:

```sh
archipelia-server join <address> <code> ana.yaml
archipelia-server join wss://host:38290/K7QM4XT2 ana.yaml
```

Give the lobby as an address and a code, or as one invite link of the form `wss://host:port/CODE`
(a private address may use `ws://`). `lobby invite` prints the code and the join token, so build
the link from the host address and the code. The player file may also be a folder of them. Add
`--out <folder>` to save your patch files in a folder (the default is the current folder).
A host whose certificate changed since you trusted it is refused unless `--trust` gives the new
fingerprint.

It sends the player file to the lobby. The host sees the player in `players list` and approves it
when the lobby asks for approval.

## For scripts

Add `--json` to any command to print its result as JSON instead of text. Long commands print
progress only as text, so a script gets a clean JSON result. `up` is the exception: it prints
one JSON object per line, one per step.

```sh
archipelia-server lobby list --json
archipelia-server room address "Friday Night" --json
archipelia-server up multiworld.yaml --json
```

Exit codes:

| Code | Meaning |
| --- | --- |
| 0 | the command worked |
| 1 | the command ran and failed: a refused file, a failed install, a room that did not start |
| 2 | a usage error: an unknown command or flag, or a missing argument |

Errors go to standard error as plain sentences. Results go to standard output.

## Troubleshooting

- The CLI says no server answers. Check `archipelia-server status` and `health`. With the
  package, read `journalctl -u archipelia`. Check you pointed at the same data folder as the
  server, and that you ran the command as a user who can read it.
- The CLI cannot read the token. Start the server once, so it makes the token, then run
  `archipelia-server token` to see the path.
- A remote refuses the connection. The pin must match the server certificate. Read it again from
  `status` on the server. A remote needs `wss://`.
- `engine install` fails. Read the message. A machine with no internet cannot download the
  engine. Check the disk space of the data folder.
- A game needs extra Python packages. `games install` lists them. Accept them with `--yes`.
- `up` says the lobby exists. Rename the lobby in the file, or add `--yes` to reuse it.
- A player file is refused. The message names the file, the player number in it and the problem.
  Fix the YAML and run again. `games template <game>` writes a correct starting point.
- The room starts but players cannot connect. Open the room port in the firewall, and set
  `publicHost` in the server settings when players reach the machine by a DNS name.
- Unlisted worlds do not run in the sandbox. See the sandbox section of the server README.
