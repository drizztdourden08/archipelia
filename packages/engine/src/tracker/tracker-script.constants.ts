/* @layer core @kind config */

const TRACKER_SCRIPT_NAME = 'tracker.py';

const TRACKER_MARK = '@tracker ';

const TRACKER_SCRIPT = `"""Regenerates a room's seed and answers what each player can reach, as a long-lived worker.

Run inside the pinned engine with the AP source as the working directory:
    python -X utf8 tracker.py --zip AP_1.zip --players players --seed 123 --spoiler 1
Each message is one JSON line after the marker. Reach requests come as JSON lines on stdin.
"""
import argparse
import json
import os
import shutil
import sys
import tempfile
import traceback
import zipfile
import zlib

sys.path.insert(0, os.getcwd())

import settings as host_settings  # noqa: E402

host_settings.no_gui = True
host_settings.skip_autosave = True

from Utils import restricted_loads  # noqa: E402

MARK = "${TRACKER_MARK}"
MULTIDATA_SUFFIX = ".archipelago"
MAX_FORMAT_VERSION = 3
OUT = sys.stdout


def say(message):
    OUT.write(MARK + json.dumps(message, ensure_ascii=False, separators=(",", ":")) + "\\n")
    OUT.flush()


def read_multidata(zip_path):
    with zipfile.ZipFile(zip_path) as archive:
        name = next((entry for entry in archive.namelist() if entry.endswith(MULTIDATA_SUFFIX)), None)
        if name is None:
            raise SystemExit("No .archipelago found in archive.")
        data = archive.read(name)
    if data[0] > MAX_FORMAT_VERSION:
        raise SystemExit("Incompatible multidata.")
    return restricted_loads(zlib.decompress(data[1:]))


def names_by_id(package, key):
    return {number: name for name, number in package.get(key, {}).items()}


def base_table(multidata):
    slots = multidata["slot_info"]
    found = multidata["locations"]
    packages = multidata.get("datapackage", {})
    items = {game: names_by_id(package, "item_name_to_id") for game, package in packages.items()}
    places = {game: names_by_id(package, "location_name_to_id") for game, package in packages.items()}

    def game_of(slot):
        return slots[slot].game if slot in slots else ""

    rows = []
    for finder in sorted(found):
        for location_id, entry in sorted(found[finder].items()):
            item_id, receiver = entry[0], entry[1]
            rows.append({
                "slot": finder, "id": location_id, "region": None, "sphere": None, "receiver": receiver,
                "name": places.get(game_of(finder), {}).get(location_id, str(location_id)),
                "item": items.get(game_of(receiver), {}).get(item_id, str(item_id)),
                "flags": int(entry[2]) if len(entry) > 2 else 0,
            })
    named = [{"slot": slot, "name": info.name, "game": info.game, "player": slot in found} for slot, info in sorted(slots.items())]
    return {"logic": "pending", "detail": None, "slots": named, "locations": rows}


def set_options(options):
    known = host_settings.get_settings()
    for path, value in options.items():
        *groups, key = path.split(".")
        entry = {key: value}
        for group in reversed(groups):
            entry = {group: entry}
        known.update(entry)


def regenerate(args, out_dir):
    set_options(json.loads(args.options))
    argv = ["Generate.py", "--seed", args.seed, "--player_files_path", args.players, "--outputpath", out_dir, "--spoiler", args.spoiler]
    if args.skip_balancing:
        argv.append("--skip_prog_balancing")
    sys.argv = argv
    import Generate
    from Main import main as generate_main
    settings, seed = Generate.main()
    return generate_main(settings, seed)


def placed_of(world):
    return {(loc.player, loc.address): loc for loc in world.get_locations() if loc.address is not None}


def matches(placed, multidata):
    real = multidata["locations"]
    same = 0
    for (slot, address), loc in placed.items():
        entry = real.get(slot, {}).get(address)
        if entry is not None and loc.item is not None and tuple(entry)[:2] == (loc.item.code, loc.item.player):
            same += 1
    return same, max(len(placed), sum(len(spots) for spots in real.values()))


def spheres_of(world):
    found = {}
    for number, sphere in enumerate(getattr(world, "get_spheres", lambda: [])()):
        if not sphere:
            break
        for loc in sphere:
            if loc.address is not None:
                found[(loc.player, loc.address)] = number + 1
    return found


def enrich(table, placed, spheres):
    for row in table["locations"]:
        loc = placed.get((row["slot"], row["id"]))
        if loc is None:
            continue
        row["region"] = loc.parent_region.name if loc.parent_region is not None else None
        row["sphere"] = spheres.get((row["slot"], row["id"]))


def reach(world, placed, events, checked):
    from BaseClasses import CollectionState
    state = CollectionState(world)
    done = set()
    for entry in checked:
        for address in entry["ids"]:
            loc = placed.get((entry["slot"], address))
            if loc is None or loc.item is None:
                continue
            done.add((entry["slot"], address))
            state.collect(loc.item, True)
    sweep = getattr(state, "sweep_for_advancements", None) or state.sweep_for_events
    sweep(locations=events)
    open_now = {}
    for key, loc in placed.items():
        if key not in done and loc.can_reach(state):
            open_now.setdefault(key[0], []).append(key[1])
    return [{"slot": slot, "ids": sorted(ids)} for slot, ids in sorted(open_now.items())]


def build(args, multidata, table):
    out_dir = tempfile.mkdtemp(prefix="archipelia-tracker-")
    try:
        world = regenerate(args, out_dir)
        placed = placed_of(world)
        same, total = matches(placed, multidata)
        if same != total:
            table.update(logic="mismatch", detail=f"{same} of {total} locations match the room")
            return None
        enrich(table, placed, spheres_of(world))
        table.update(logic="ready", detail=None)
        return world, placed
    except (Exception, SystemExit):
        table.update(logic="failed", detail=traceback.format_exc(limit=3)[-600:])
        return None
    finally:
        shutil.rmtree(out_dir, ignore_errors=True)


def serve(world, placed):
    events = [loc for loc in world.get_locations() if loc.address is None]
    for line in sys.stdin:
        if not line.strip():
            continue
        request = json.loads(line)
        try:
            say({"type": "reach", "id": request["id"], "reach": reach(world, placed, events, request["checked"])})
        except Exception as error:
            say({"type": "error", "id": request.get("id"), "detail": repr(error)[:300]})


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--zip", required=True)
    parser.add_argument("--players")
    parser.add_argument("--seed")
    parser.add_argument("--spoiler", default="1")
    parser.add_argument("--skip-balancing", action="store_true")
    parser.add_argument("--options", default="{}")
    args = parser.parse_args()
    multidata = read_multidata(args.zip)
    table = base_table(multidata)
    say({"type": "table", "table": table})
    if not args.players or not args.seed:
        table.update(logic="unavailable")
        say({"type": "table", "table": table})
        return
    built = build(args, multidata, table)
    say({"type": "table", "table": table})
    if built is not None:
        serve(*built)


main()
`;

export { TRACKER_MARK, TRACKER_SCRIPT, TRACKER_SCRIPT_NAME };
