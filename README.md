# OG CODE

An independent product built from an OpenCode clone maintained by [Hemanth Kumar M](https://github.com/devhemanthac-commits). OG CODE adds optional ObjectGraph document evidence to the coding workflow.

**Source:** [devhemanthac-commits/og-code-standalone](https://github.com/devhemanthac-commits/og-code-standalone) · **Upstream:** [anomalyco/opencode](https://github.com/anomalyco/opencode)

## Try the preview

Use the Bun version pinned in the root package.json. From the repository:

    bun install --frozen-lockfile
    bun run dev --standalone

Attach an existing .og exported from [OG Workbench](https://og-workbench.pages.dev/) and ask a specific question about it. In the terminal, use the existing file attachment or @file workflow. For example, attach tests/og-code/fixtures/workshop.og and ask for the robotics workshop deadline, including the outside-Mysuru exception. The original export contains both the table row and the linked footnote.

For this preview, normal attachments and all upstream provider, configuration, and plugin identifiers remain on their existing paths. There is no separate installer or package registry release yet.

## What is supported

- The single-line evidence subset produced by OG Workbench, not the entire [ObjectGraph specification](https://github.com/OpenGigantic/hachi/blob/main/spec/og-spec-v1.0.md). Conversion remains in OG Workbench; this feature reads existing exports.
- Selection uses overlap with query terms, a boost for an exact quoted phrase, and bounded traversal of related notes. It passes only selected excerpts and their citations to the configured model provider.
- The parser does not execute content, follow external URLs, or request additional filesystem permissions. Document text is quoted as untrusted data. This is not antivirus or a guarantee that a model will ignore instructions in the document. Avoid attaching confidential files to an external model.
- The preview limits .og attachments to 2 MiB, 12,000 nodes, and about 7,000 characters of evidence. An unsupported export gets an error rather than an unbounded context dump.

## Test the reader

    node --test tests/og-code/evidence.test.ts

The tests cover a real Workbench export, linked evidence, missing matches, instruction-like text, invalid data, and the context budget.

## Attribution

Based on [OpenCode](https://github.com/anomalyco/opencode) and its contributors. OG CODE is not affiliated with the OpenCode team. The original [MIT license and copyright notice](LICENSE) are retained. Upstream tools, documentation, services, and integration names remain credited and are not operated by OG CODE.

## Branding and compatibility

The terminal and desktop/web app display **OG CODE**. This repository owns the
project README, documentation menu, feedback, and issue-reporting links. The
standalone repo URL is the source of truth; the older fork is only for proposing
ObjectGraph upstream.

The MIT notices, upstream attribution and migration references remain unchanged.
Existing package and plugin identifiers, config keys, protocol headers, provider
and authentication endpoints, schema URLs, and release plumbing are compatibility
contracts, not OG CODE links. OpenCode's inherited marketing site and release
automation are reference source, not OG CODE services or deployments.
