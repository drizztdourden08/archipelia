/* @layer core @kind config */

const SAVED_CHECKS_SCRIPT_NAME = 'saved_checks.py';

const SAVED_CHECKS_MARK = '@checks ';

const SAVED_CHECKS_SCRIPT = `"""Prints the locations each slot has checked, read from a room's save.

Run inside the pinned engine with the AP source as the working directory:
    python -X utf8 saved_checks.py --save AP_123.apsave
"""
import argparse
import json
import os
import sys
import zlib

sys.path.insert(0, os.getcwd())

from Utils import restricted_loads  # noqa: E402


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--save", required=True)
    args = parser.parse_args()
    with open(args.save, "rb") as handle:
        save = restricted_loads(zlib.decompress(handle.read()))
    rows = [{"team": team, "slot": slot, "ids": sorted(ids)} for (team, slot), ids in sorted(save.get("location_checks", {}).items())]
    print("${SAVED_CHECKS_MARK}" + json.dumps(rows, separators=(",", ":")), flush=True)


main()
`;

export { SAVED_CHECKS_MARK, SAVED_CHECKS_SCRIPT, SAVED_CHECKS_SCRIPT_NAME };
