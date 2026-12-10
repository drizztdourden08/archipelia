<!-- @layer docs @kind doc -->
# Archipelia server

The headless lobby server. It is the `server` target of the desktop app: `server/main.ts` runs
under Brock's `runServer`, with the same core the desktop embeds (`@archipelia/server`).

## Run it

```text
archipelia launch server none          a dev launch from a worktree
node dist/server/main.mjs --user-data=<folder>
archipelia-server [command]            the packaged launcher (tarball, .deb, Docker image)
```

Commands: `start` (the default), `health`, `status`, `token`, `up <file>`, `engine`, `games`,
`lobby`, `players`, `worlds`, `room`, `files`, `watch`, `remote` and `help`. Run
`archipelia-server help` for every command and flag, or `help <group>` for one group.
`up multiworld.yaml` sets a whole multiworld up from one file (engine, games, lobby, players,
options) and `--start` runs the room. The full guide for a terminal user, with install,
remote use, scripts and troubleshooting, is `docs/terminal.md`. A commented example file is
`docs/examples/multiworld.yaml`.

## Settings

A TOML file and the environment. The environment wins. The file is `--config=<file>`, else
`ARCHIPELIA_CONFIG`, else `<data folder>/server.toml`, else `/etc/archipelia/server.toml`.
The data folder is Brock's `resolveDataDir`: `--user-data=`, else `BROCK_DATA_DIR`, else `STATE_DIRECTORY`,
else `./.user-data`.

| Key | Environment | Default |
|---|---|---|
| `port` | `ARCHIPELIA_PORT` | 38290 |
| `network` (`off`, `lan`, `lan-and-internet`) | `ARCHIPELIA_NETWORK` | `lan` |
| `loopback` (bind 127.0.0.1 only) | `ARCHIPELIA_LOOPBACK` | false |
| `publicLookup` (public IP lookup) | `ARCHIPELIA_PUBLIC_LOOKUP` | true |
| `publicHost` (room host given to every player) | `ARCHIPELIA_PUBLIC_HOST` | the host each player used to reach the lobby |
| `engine.version` | `ARCHIPELIA_ENGINE` | the default engine |
| `engine.python` | `ARCHIPELIA_PYTHON` | the tested Python |
| `engine.auto` (install on start) | `ARCHIPELIA_ENGINE_AUTO` | true |
| `tls.key`, `tls.cert` | `ARCHIPELIA_TLS_KEY`, `ARCHIPELIA_TLS_CERT` | none |
| `tls.selfSigned` | `ARCHIPELIA_TLS_SELF_SIGNED` | true |

## Room address

A room hosted on this machine is given to each player with a host that player can reach.
`publicHost` wins when it is set: a host name or an IP, with no port, for a DNS name or a
reverse proxy. Without it, each player gets the host they typed to reach the lobby, so a LAN
player gets the LAN address and an internet player the public address, with no setup. A
player who reached the lobby on loopback gets the address of the network card. A server
behind a cloud NAT works without `publicHost` as long as the players use its public address.

## TLS

With no key and certificate configured, the first start makes a self-signed P-256 certificate
under `Data/server/tls/` (key mode 0600, valid ten years, made again 30 days before it ends)
and logs its SHA-256 fingerprint. The desktop pins that fingerprint. The lobby then speaks wss,
which also lifts the "LAN only" limit of the internet modes. `tls.selfSigned = false` with no
pair keeps plain ws.

## Engine

On a machine with no engine, the first start installs the default engine through the same
install path as the desktop (Python and Archipelago from the version feed, then the smoke
check), and logs the progress. `ARCHIPELIA_ENGINE=0.6.8` picks another version. `engine.auto =
false` leaves it to `archipelia-server engine install`.

## Docker

`docker/compose.yaml` is the example. Engines live on the `/data` volume. In a container,
discovery and port mapping do not reach the host network, so the example sets the network to
`off` and publishes the ports itself.

## Sandbox (bubblewrap)

Unlisted worlds run in bubblewrap. `server.osPackages` puts it in the .deb `Depends` and in the
Docker image. It needs unprivileged user namespaces:

- On the host, `user.max_user_namespaces` above 0. On Ubuntu 24.04 and later also
  `kernel.apparmor_restrict_unprivileged_userns=0`, or an AppArmor profile for `/usr/bin/bwrap`
  with the `userns` permission.
- In a container, Docker's default seccomp and AppArmor profiles refuse the calls bubblewrap
  makes. The compose example sets `seccomp=unconfined`, `apparmor=unconfined` and
  `systempaths=unconfined` (Docker masks parts of `/proc` otherwise), and keeps `cap_drop: ALL`,
  a read-only root and the image user (uid 10001). Swap `seccomp=unconfined` for Docker's
  default profile with `unshare`, `setns`, `clone`, `clone3`, `mount`, `umount2` and `pivot_root`
  allowed. Never use `--privileged` or `--cap-add SYS_ADMIN`: they hand the container what the
  sandbox exists to withhold. The compose example has not been run on a Docker host yet.
- Without a working bubblewrap an unlisted world still waits for the host to allow it, and runs
  with no sandbox.
- A confined Generate may fill 2 GiB of disk, counting its run folder and its overlay. The server
  measures both every 2 seconds and stops the run, and again when it ends. The lobby then fails
  with a plain message and the overlay is removed.
- A confined run may start as many tasks as the server user holds when it starts, plus 2048
  (the kernel's `RLIMIT_NPROC` counts every process and thread of that user). The limit follows
  the load, so it never starves the server. Without `/proc/loadavg` it is left out and the pid
  namespace is the only bound.

## Admin API

A WebSocket at `/archipelia/admin` on the lobby port. The first message is `admin.hello` with the
admin token (`archipelia-server token` prints the token file path). Every request is one JSON
message with a `type` and a `seq`; the reply is `admin.reply`. The calls are listed in
`packages/lobby-protocol/README.md`.

`room.command` runs one console line in the room of a started lobby, such as `/send Ana Hookshot`:

```json
{ "type": "room.command", "seq": 7, "lobbyId": "lb_1a2b3c4d", "line": "/send Ana Hookshot" }
```

It replies with the lobby. It fails when the lobby has no running room, or when `line` is empty,
longer than 500 characters or holds a line break.
