# Luma Island UI Prototype

A clean-room Tauri 2 prototype for a Windows desktop dynamic pill. This is an original interface inspired by the interaction pattern of top-screen desktop companions; it does not use Island's source code, branding, or artwork.

## Current milestone

- Transparent, frameless Tauri window configuration
- Always-on-top and taskbar-hidden desktop shell
- Collapsed dynamic pill with live clock and status
- Expand/collapse interaction
- `Ctrl/Cmd + K` toggle and `Escape` collapse
- Home, Clipboard, Focus, and Controls tab states
- Music, quick-action, focus-session, and settings demo interactions
- Responsive layout for narrower windows

## Run

```bash
pnpm install
pnpm dev
```

To run the desktop shell with Tauri on a machine with a graphical environment:

```bash
pnpm tauri dev
```

Build the web bundle:

```bash
pnpm build
```

Build a Windows installer from Windows:

```bash
pnpm tauri build
```

## Next implementation slices

1. Add a Rust command for window positioning at the top-center of the primary monitor.
2. Add native global shortcut registration.
3. Add Windows clipboard history via a Rust plugin or native Windows APIs.
4. Add media-session integration and real status events.
5. Add system-tray lifecycle, settings persistence, and multi-monitor support.
