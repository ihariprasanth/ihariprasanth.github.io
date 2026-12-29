"""Fetch public LeetCode submission calendar and stats for ihariprasanth.

Outputs portfolio-site/leetcode-data.js so the static GitHub Pages heatmap works
offline/instantly without CORS issues or client-side API rate limits.
"""

from __future__ import annotations

import datetime as dt
import json
from pathlib import Path
import urllib.request

USERNAME = "ihariprasanth"
OUT_PATH = Path(__file__).resolve().parents[1] / "leetcode-data.js"

GRAPHQL_URL = "https://leetcode.com/graphql"
CALENDAR_QUERY = """
query userProfileCalendar($username: String!, $year: Int) {
  matchedUser(username: $username) {
    username
    userCalendar(year: $year) {
      activeYears
      streak
      totalActiveDays
      submissionCalendar
    }
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
  }
}
"""


def _post_graphql(variables: dict) -> dict:
    payload = json.dumps({"query": CALENDAR_QUERY, "variables": variables}).encode("utf-8")
    req = urllib.request.Request(
        GRAPHQL_URL,
        data=payload,
        headers={
            "Content-Type": "application/json",
            "User-Agent": "Mozilla/5.0 (compatible; PortfolioHeatmapSync/1.0)",
            "Referer": f"https://leetcode.com/{USERNAME}/",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    if data.get("errors"):
        raise RuntimeError(f"LeetCode GraphQL errors: {data['errors']}")
    return data["data"]["matchedUser"]


def _normalize_calendar(raw_json: str) -> dict[str, int]:
    raw = json.loads(raw_json or "{}")
    by_date: dict[str, int] = {}
    for ts_str, count in raw.items():
        d = dt.datetime.fromtimestamp(int(ts_str), tz=dt.timezone.utc).strftime("%Y-%m-%d")
        by_date[d] = by_date.get(d, 0) + int(count)
    return dict(sorted(by_date.items()))


def _compute_streak_from_days(days_map: dict[str, int], start: dt.date, end: dt.date) -> int:
    best = 0
    cur = 0
    d = start
    while d <= end:
        if days_map.get(d.isoformat(), 0) > 0:
            cur += 1
            if cur > best:
                best = cur
        else:
            cur = 0
        d += dt.timedelta(days=1)
    return best


def main() -> None:
    base = _post_graphql({"username": USERNAME})
    cal = base["userCalendar"]
    active_years = sorted(cal.get("activeYears") or [])
    stats_list = base["submitStatsGlobal"]["acSubmissionNum"]
    solved = {item["difficulty"].lower(): int(item["count"]) for item in stats_list}

    rolling_days = _normalize_calendar(cal.get("submissionCalendar", "{}"))
    today_utc = dt.datetime.now(dt.timezone.utc).date()
    rolling_start = today_utc - dt.timedelta(days=364)
    # Keep strictly inside the rolling 365-day window for the "past one year" view
    rolling_window = {
        k: v for k, v in rolling_days.items()
        if rolling_start.isoformat() <= k <= today_utc.isoformat() and v > 0
    }

    calendars: dict[str, dict] = {
        "current": {
            "label": "Current",
            "start": rolling_start.isoformat(),
            "end": today_utc.isoformat(),
            "totalSubmissions": sum(rolling_window.values()),
            "totalActiveDays": int(cal.get("totalActiveDays") or len(rolling_window)),
            "maxStreak": int(cal.get("streak") or _compute_streak_from_days(rolling_window, rolling_start, today_utc)),
            "days": rolling_window,
        }
    }

    for yr in active_years:
        ydata = _post_graphql({"username": USERNAME, "year": int(yr)})["userCalendar"]
        ydays = {k: v for k, v in _normalize_calendar(ydata.get("submissionCalendar", "{}")).items() if v > 0}
        ystart = dt.date(int(yr), 1, 1)
        yend = min(dt.date(int(yr), 12, 31), today_utc)
        calendars[str(yr)] = {
            "label": str(yr),
            "start": ystart.isoformat(),
            "end": dt.date(int(yr), 12, 31).isoformat(),
            "totalSubmissions": sum(ydays.values()),
            "totalActiveDays": int(ydata.get("totalActiveDays") or len(ydays)),
            "maxStreak": int(ydata.get("streak") or _compute_streak_from_days(ydays, ystart, yend)),
            "days": ydays,
        }

    out = {
        "username": USERNAME,
        "updatedAt": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "solved": solved,
        "activeYears": active_years,
        "calendars": calendars,
    }
    OUT_PATH.write_text("window.LEETCODE_DATA = " + json.dumps(out, indent=2) + ";\n", encoding="utf-8", newline="\n")
    print(f"Saved {OUT_PATH}")
    print(f"Solved: {solved}")
    print(f"Active years: {active_years}")
    print(f"Current rolling year: {calendars['current']['totalSubmissions']} submissions, "
          f"{calendars['current']['totalActiveDays']} active days, max streak {calendars['current']['maxStreak']}")


if __name__ == "__main__":
    main()
