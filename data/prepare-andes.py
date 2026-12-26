"""Convert an unedited USGS ComCat CSV export to the compact teaching snapshot.

Run from the repository root. The optional classroom data refresh is separate
from the build. The program reads a CSV file and sends JSON to standard output.
"""

import csv
import json
import math
import sys
from datetime import datetime, timezone

QUERY = (
    "https://earthquake.usgs.gov/fdsnws/event/1/query?format=csv"
    "&starttime=2015-01-01T00:00:00&endtime=2024-12-31T23:59:59.999"
    "&minlatitude=-25&maxlatitude=-20&minlongitude=-72.5&maxlongitude=-65"
    "&minmagnitude=5&eventtype=earthquake&orderby=time-asc"
)
TEXT = ("id", "time", "magType", "locationSource", "magSource")
NUMBERS = ("longitude", "latitude", "depth", "mag", "depthError")


def extract(reader):
    records = []
    ids = set()
    for row in reader:
        event = {key: row[key] for key in TEXT}
        event.update({key: float(row[key]) for key in NUMBERS})
        if not (
            all(event[key] for key in TEXT)
            and all(math.isfinite(event[key]) for key in NUMBERS)
            and event["id"].isalnum()
            and event["id"] not in ids
            and row["type"] == "earthquake"
            and row["status"] == "reviewed"
            and "2015-" <= event["time"] < "2025-"
            and -72.5 <= event["longitude"] <= -65
            and -25 <= event["latitude"] <= -20
            and event["mag"] >= 5
            and 0 <= event["depth"] <= 300
            and event["depthError"] >= 0
        ):
            raise ValueError(f"Review record {event['id']} and the display bounds before updating.")
        ids.add(event["id"])
        records.append(event)
    if not records:
        raise ValueError("Expected USGS event rows")
    return sorted(records, key=lambda event: (event["time"], event["id"]))


if __name__ == "__main__":
    with open(sys.argv[1], encoding="utf-8", newline="") as file:
        events = extract(csv.DictReader(file))
    result = {
        "source": "U.S. Geological Survey, ANSS Comprehensive Earthquake Catalog",
        "query": QUERY,
        "retrieved": datetime.now(timezone.utc).date().isoformat(),
        "events": events,
    }
    print(json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False))
