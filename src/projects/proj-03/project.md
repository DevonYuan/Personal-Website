---
id: proj-03
number: "04"
name: Fleet
subtitle: Turn spare hardware into your own personal cloud
category: Electron / TypeScript / React / Docker
year: "2026"
github_url: https://github.com/DevonYuan/Fleet
image: projects/fleet/overview.png
screenshots: projects/fleet/overview.png, projects/fleet/devices.png
---

Fleet is a free, open-source desktop app that turns the computers you already own into your own personal cloud. Instead of paying for cloud hosting to run apps, databases or store files, it provisions those resources on your spare machines — desktops, laptops and home servers — over your local network, with no mandatory account, subscription or cloud AI provider. Fleet doesn't replace Docker or a hypervisor; it builds on them.

Pair a computer over SSH and Fleet inspects its OS, CPU architecture, available CPU, memory, storage and whether Docker is installed. From there you can deploy Docker containers (from an image, Dockerfile or Compose project) with CPU/memory limits, environment variables, ports, health checks and logs, opened locally through an SSH tunnel; provision persistent PostgreSQL databases with connection strings and built-in SQL inspection; create S3-compatible buckets on spare disk space; and group everything into projects. Automatic device selection ranks hosts by what each workload needs, and infrastructure policies distinguish strict limits from preferences — such as keeping a gaming PC free in the evenings.

Recovery is algorithm-first: a lightweight monitor watches host metrics, container events, health checks and logs, then applies deterministic rules and standard algorithms. AI is optional and disabled by default — if enabled, a local model can only recommend from a small set of permitted actions, with Fleet validating and auditing every step. The interface shows paired devices as an interactive 3D map, while an interactive 3D aircraft overview lets you click parts of the jet to see what you can add.

Built with Electron, React and TypeScript, using Docker Engine/Compose over SSH for workloads and SQLite for local state.