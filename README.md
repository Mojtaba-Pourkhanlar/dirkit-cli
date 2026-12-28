# dirkit-cli

[![npm version](https://img.shields.io/npm/v/dirkit-cli.svg)](https://www.npmjs.com/package/dirkit-cli)
[![license](https://img.shields.io/npm/l/dirkit-cli.svg)](https://github.com/Mojtaba-Pourkhanlar/dirkit-cli/blob/main/LICENSE)

A fast, lightweight, and modular CLI tool to scaffold and maintain directory architectures for your projects (Next.js, Vite, React, and more).

`dirkit-cli` isn't just a one-time initializer—it saves your architecture preferences in a `dirkit.config.json` file so you can consistently generate new modules (features, components, slices, services, etc.) throughout the entire lifecycle of your project.

---

## Features

- **Auto-detection:** Automatically detects your framework (`Next.js`, `Vite`, or generic), `src/` directory, and `TypeScript` setup.
- **Built-in Architectures:** Supports **Feature-Based**, **Component-Based**, and **Feature-Sliced Design (FSD)**.
- **Modular Scaffolding (`dirkit-cli add`):** Generate new modules following your project's exact structure anytime.
- **Zero Runtime Overhead:** Run directly via `npx` without adding dependencies to your project.
- **Fully Customizable:** Edit `dirkit.config.json` to tailor paths, subfolders, and custom generators to match your team's conventions.

---

## Quick Start

### 1. Initialize your project structure

Run `dirkit-cli` in the root of your project:

```bash
npx dirkit-cli
# or
npx dirkit-cli init
```

You will be prompted to choose:

1. Architecture template (`Feature-Based`, `Component-Based`, or `FSD`)
2. Base directory (e.g., `src` or `.`)
3. Placeholder file inside each folder (`.gitkeep`, `index.ts`/`index.js`, or none)

This creates your initial directory tree **and** saves a `dirkit.config.json` file in your project root.

---

## Adding New Modules

Once initialized, you can scaffold new modules anytime using `dirkit-cli add`:

### Interactive Mode

```bash
npx dirkit-cli add
```

### Direct Mode

Pass the generator type and module name directly:

```bash
# Feature-Based
npx dirkit-cli add feature dashboard
npx dirkit-cli add shared Button

# Component-Based
npx dirkit-cli add component Modal
npx dirkit-cli add layout Sidebar
npx dirkit-cli add service payment
npx dirkit-cli add hook useDebounce

# Feature-Sliced Design (FSD)
npx dirkit-cli add feature auth
npx dirkit-cli add entity user
npx dirkit-cli add widget header
npx dirkit-cli add page settings
```

> **Note:** Module names are automatically formatted to `kebab-case` (e.g., `User Profile` → `user-profile`).

---

## Visual Examples (Command → Generated Structure)

### Initialize Project (`Feature-Based`)

```bash
npx dirkit-cli init
```

_Select: `Feature-Based` → `src` → `index.ts`_

```text
src/
├── config/
│   └── index.ts
├── features/
│   ├── index.ts
│   └── auth/
│       ├── components/
│       │   └── index.ts
│       ├── hooks/
│       │   └── index.ts
│       ├── services/
│       │   └── index.ts
│       └── types/
│           └── index.ts
└── shared/
    ├── components/
    │   └── ui/
    │       └── index.ts
    ├── hooks/
    │   └── index.ts
    ├── lib/
    │   └── index.ts
    ├── types/
    │   └── index.ts
    └── utils/
        └── index.ts

dirkit.config.json   <-- Saved in project root
```

### Add a New Feature

```bash
npx dirkit-cli add feature dashboard
```

```text
src/features/dashboard/
├── index.ts
├── components/
│   └── index.ts
├── hooks/
│   └── index.ts
├── services/
│   └── index.ts
└── types/
    └── index.ts
```

### Add a Slice (`Feature-Sliced Design`)

```bash
npx dirkit-cli add feature checkout
```

```text
src/features/checkout/
├── index.ts
├── api/
│   └── index.ts
├── model/
│   └── index.ts
└── ui/
    └── index.ts
```

---

## Customization (`dirkit.config.json`)

Every `dirkit-cli` project is driven by `dirkit.config.json`. You can modify this file freely to customize existing generators or add brand-new ones.

### Example Config

```json
{
  "architecture": "feature-based",
  "baseDir": "src",
  "fileMode": "index",
  "typescript": true,
  "generators": {
    "feature": {
      "basePath": "features",
      "subDirs": ["components", "hooks", "services", "types"]
    },
    "shared": {
      "basePath": "shared/components/ui",
      "subDirs": []
    }
  }
}
```

### Configuration Fields

| Field          | Type                                            | Description                                                                             |
| :------------- | :---------------------------------------------- | :-------------------------------------------------------------------------------------- |
| `architecture` | `"feature-based" \| "component-based" \| "fsd"` | The base architecture selected during `init`.                                           |
| `baseDir`      | `string`                                        | Root folder where directories are created (e.g., `"src"` or `"."`).                     |
| `fileMode`     | `"gitkeep" \| "index" \| "none"`                | File placed inside newly created folders (`.gitkeep`, `index.ts`/`index.js`, or empty). |
| `typescript`   | `boolean`                                       | Determines whether generated index files use `.ts` or `.js`.                            |
| `generators`   | `Record<string, Generator>`                     | Defines all available module types for `dirkit-cli add`.                                |

### How to Create a Custom Generator

Want to add a custom module type—like `api`, `store`, or `module`? Just add a new entry under `generators` in `dirkit.config.json`:

```json
{
  "generators": {
    "feature": {
      "basePath": "features",
      "subDirs": ["ui", "api", "hooks", "schemas", "types"]
    },
    "store": {
      "basePath": "shared/stores",
      "subDirs": ["slices", "selectors"]
    },
    "api": {
      "basePath": "services/api",
      "subDirs": ["endpoints", "types"]
    }
  }
}
```

Now you can immediately run:

```bash
npx dirkit-cli add store cart
```

And `dirkit-cli` will generate:

```text
src/shared/stores/cart/
├── index.ts
├── slices/
│   └── index.ts
└── selectors/
    └── index.ts
```

### How to Customize an Existing Generator

For example, if you prefer `api` instead of `services` inside every new feature, simply update `subDirs`:

```json
"feature": {
  "basePath": "features",
  "subDirs": ["components", "hooks", "api", "types"]
}
```

---

## Contributing Custom Built-in Templates (For Package Developers)

If you want to add a new built-in architecture template to `dirkit-cli` itself, edit `src/templates.ts` and add a new object to the `TEMPLATES` array:

```ts
{
  id: "clean-arch",
  label: "Clean Architecture",
  hint: "Separate domain, application, and infrastructure layers",
  dirs: [
    "domain/entities",
    "domain/repositories",
    "application/use-cases",
    "infrastructure/api",
    "presentation/components",
  ],
  generators: {
    module: {
      label: "Module",
      hint: "Create a new clean architecture module",
      basePath: "modules",
      subDirs: ["domain", "application", "infrastructure", "presentation"],
    },
  },
}
```

Then rebuild the package:

```bash
npm run build
```

---

## License

ISC © [Mojtaba Pourkhanlar](https://github.com/Mojtaba-Pourkhanlar)
