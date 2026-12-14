<h1 align="center"><a href="https://github.com/devhemanthac-commits/og-code-standalone">OG CODE</a></h1>

<p align="center">An open-source AI coding agent with ObjectGraph attachments.<br>Maintained by <a href="https://github.com/devhemanthac-commits">Hemanth Kumar M</a>.</p>

<p align="center">
  <a href="https://github.com/devhemanthac-commits/og-code-standalone">Source</a> ·
  <a href="https://github.com/devhemanthac-commits/og-code-standalone/issues">Issues and feedback</a> ·
  <a href="https://github.com/devhemanthac-commits/og-code-standalone/releases">Releases</a> ·
  <a href="https://github.com/devhemanthac-commits/og-code-standalone/blob/dev/LICENSE">MIT license</a>
</p>

---

### Installation

Install the Bun version pinned in [`package.json`](./package.json), then run:

```bash
git clone https://github.com/devhemanthac-commits/og-code-standalone.git
cd og-code-standalone
bun install --frozen-lockfile
bun run dev --standalone
```

> [!NOTE]
> OG CODE currently runs from source. No OG CODE npm package, one-line installer, or desktop binaries have been published.

### Desktop App (Source Preview)

The desktop and web client source is in [`packages/desktop`](./packages/desktop). The native desktop build has not been verified for this project.

### Agents

Use `Tab` in the terminal UI to switch between the built-in agents:

- **build** is the default agent for editing and implementing changes, subject to your permission settings.
- **plan** is available for exploration and planning without file edits by default.
- **general** is a subagent for multistep tasks; mention it with `@general`.

### ObjectGraph Attachments

Attach an existing `.og` export from [OG Workbench](https://og-workbench.pages.dev/) and ask a question about it. To try the included [example](./tests/og-code/fixtures/workshop.og), ask: *What is the robotics workshop deadline, and does it differ for people outside Mysuru?*

OG CODE selects relevant excerpts and linked notes, with document citations, instead of passing the entire graph as context. The preview supports the single-line evidence format exported by OG Workbench, not the full ObjectGraph specification. Limits: 2 MiB per `.og` attachment, 12,000 nodes, and roughly 7,000 characters of selected evidence per attachment. Selected passages go to the model provider you configure.

### Documentation

- [OG CODE source and setup](https://github.com/devhemanthac-commits/og-code-standalone#installation)
- [Run from source](./packages/cli) · [Desktop source](./packages/desktop)
- [Example and reader tests](./tests/og-code)

```bash
node --test tests/og-code/evidence.test.ts
```

### Contributing

Report bugs and suggest features in [OG CODE Issues](https://github.com/devhemanthac-commits/og-code-standalone/issues). Open contributions against [this repository](https://github.com/devhemanthac-commits/og-code-standalone/pulls), not the upstream project.

### Building on OpenCode

OG CODE is an independent project built from the MIT-licensed [OpenCode](https://github.com/anomalyco/opencode) source. It is not affiliated with the OpenCode team. The original [license and copyright notice](./LICENSE) remain intact. Existing provider, plugin, and configuration identifiers are intentionally retained for compatibility.

---

**Connect with the maintainer:** [Hemanth Kumar M](https://github.com/devhemanthac-commits) · [Project feedback](https://github.com/devhemanthac-commits/og-code-standalone/issues)
