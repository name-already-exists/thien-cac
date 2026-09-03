Stop the dieu-khien local web dashboard.

Usage: /dieu-khien-stop
Example: /dieu-khien-stop

## Steps

**Step 1 — Check if it's even running**

```bash
curl -s -o /dev/null -w "%{http_code}\n" --max-time 3 http://localhost:4000/
```

If this doesn't return `200`, it's already stopped — report that and stop, no need to search for a process.

**Step 2 — Find the process**

Windows Git Bash has no `pkill`/`kill -f`. Use PowerShell via the Bash tool instead:

```bash
powershell -NoProfile -Command "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | Select-Object ProcessId, CommandLine"
```

Find the row whose `CommandLine` is `server.js` (or ends in `dieu-khien\server.js`).

**Step 3 — Kill it**

```bash
powershell -NoProfile -Command "Stop-Process -Id <PID> -Force"
```

Two-step (list, then kill by literal PID) is more reliable than a single filtered kill
command from this tool — building the PowerShell filter with `Where-Object { ... }` and
`$(...)` interpolation inside a double-quoted Bash `-Command` string gets mangled by Bash's
own command substitution.

**Step 4 — Confirm it's down**

```bash
curl -s -o /dev/null -w "%{http_code}\n" --max-time 3 http://localhost:4000/ || echo "stopped"
```

`000`/curl error = stopped; `200` = still running (retry Step 2-3).

**Step 5 — Report**

Tell the user the app is stopped.
