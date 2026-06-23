# OpenClaw Feishu/Lark

Third-party OpenClaw channel plugin for Feishu and Lark workplace chats. Forked from the official `@openclaw/feishu` plugin — same channels and config, with a distinct plugin id (`openclaw-feishu`) so it can be installed alongside or instead of the official one.

Install from OpenClaw:

```bash
openclaw plugin add openclaw-feishu
```

For local development, build and install from a packed tarball:

```bash
./scripts/build.sh            # builds dist/ and packs release/openclaw-feishu-*.tgz
openclaw plugin install ./release/openclaw-feishu-2026.6.9.tgz
```

Configure the Feishu/Lark app credentials in OpenClaw, then connect the plugin to the chats where agents should receive and send messages.
