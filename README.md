<p align="center">
  <img src="static/docwriter-mark.svg" width="88" alt="DocWriter" />
</p>

<h1 align="center">DocWriter</h1>

<p align="center">
  DocWriter is a human-first editor designed for writing with AI agents.
</p>

<p align="center">
  <a href="https://docwriter.org">Website</a>
  ·
  <a href="https://docs.docwriter.org">Documentation</a>
  ·
  <a href="https://docs.docwriter.org/quickstart">Quickstart</a>
</p>

<p align="center">
  <img src="docs/images/intro-flow.gif" width="900" alt="A writer keeps working while reviewing an agent edit in DocWriter" />
</p>

DocWriter is a human-first editor designed for writing with AI agents. Most AI writing tools are built around the agent. DocWriter is built around you: its interface helps you keep track of what agents are doing and steer them easily. You work on your own schedule, reviewing agent comments and edits when you're ready instead of waiting on the agent.

Your writing stays in ordinary project files that you can open with other editors, track with Git, and move between computers.

## Quick start

The interface opens in your browser, but the `docwriter` command runs on your computer so it can work with local files. Install [Git](https://git-scm.com) and Node.js 22.22.2 first.

```sh
git clone https://github.com/docwriter-org/docwriter.git
cd docwriter
npm install
npm run build
npm link

docwriter ~/writing/my-project
```

The last command opens the chosen folder in your browser. You can create and edit files without an AI account.

Connect Claude, OpenAI, Codex, Cursor, or Pi when you want to use the agent. Follow [Connect a provider](https://docs.docwriter.org/connect-provider), then complete [Your first writing workflow](https://docs.docwriter.org/quickstart).

## How the agent helps

- **Guide the agent from the draft.** Select a passage for feedback, leave an inline instruction, reply to a comment, or send the agent a request through Chat.
- **Keep writing during longer work.** The agent can research sources or revise other files while you continue with the draft.
- **Review changes in place.** Proposed edits show the words the agent wants to add or remove beside the affected passage. Your project file changes after you accept an edit.
- **Save writing preferences.** Rules tell the agent what to preserve or avoid, and references give it examples to follow.
- **Choose how proactive the agent can be.** Low, Medium, and High autonomy control what the agent may do without a direct request. Autonomy does not change how you review proposed edits.
- **Use your project files as context.** Open a project folder so the agent can use your drafts, notes, sources, images, PDFs, and other files while it works.

## Start with the documentation

- [Install DocWriter](https://docs.docwriter.org/install) and open a project folder.
- [Complete your first writing workflow](https://docs.docwriter.org/quickstart) with references, rules, and critique passes.
- [Tour the interface](https://docs.docwriter.org/tour/interface) to find files, comments, reviews, and agent activity.
- [Control agent behavior](https://docs.docwriter.org/agent/agent-behavior) to set autonomy or pause the agent.
- [Add writing rules](https://docs.docwriter.org/customize/rules) for preferences that should apply across requests.
- [Fix common problems](https://docs.docwriter.org/help/recovery) after a crash, dangling proposal, or blank editor.

## Development

Use Node.js 22.22.2, which is pinned in `.nvmrc`. From your checkout, install the packages and start the development version with a folder for your test documents:

```sh
nvm use
npm install
node bin/docwriter-dev.js ~/writing/docwriter-test
```

Keep the terminal open, edit the application code, and save; you will see your changes in the browser at `http://127.0.0.1:5173` without rebuilding. You can also use `npm run dev:workspace -- ~/writing/docwriter-test`.

Read [Contributor setup](https://docs.docwriter.org/contribute/setup) for restart instructions and checks before submitting a code change. Use `npm run docs` to preview the documentation.

## About the project

A project by the [Full Stack Data Lab](https://fsdatalab.github.io/) and the [WInE Lab](https://www.cs.cmu.edu/~sherryw/group.html) at CMU, with researchers at the [Carnegie Mellon University Computer Science Department](https://cs.cmu.edu), the [CMU Human-Computer Interaction Institute](https://hcii.cmu.edu), and [UC Berkeley EECS](https://eecs.berkeley.edu).
