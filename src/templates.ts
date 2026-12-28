export type ArchId = "feature-based" | "component-based" | "fsd";

export interface GeneratorConfig {
  label: string;
  hint: string;
  basePath: string;
  subDirs: string[];
}

export interface ArchTemplate {
  id: ArchId;
  label: string;
  hint: string;
  dirs: string[];
  generators: Record<string, GeneratorConfig>;
}

export const TEMPLATES: ArchTemplate[] = [
  {
    id: "feature-based",
    label: "Feature-Based",
    hint: "Organize code by feature (great for medium to large projects)",
    dirs: [
      "features",
      "features/auth/components",
      "features/auth/hooks",
      "features/auth/services",
      "features/auth/types",
      "shared/components/ui",
      "shared/hooks",
      "shared/lib",
      "shared/utils",
      "shared/types",
      "config",
    ],
    generators: {
      feature: {
        label: "Feature",
        hint: "Create a new feature slice (components, hooks, services, types)",
        basePath: "features",
        subDirs: ["components", "hooks", "services", "types"],
      },
      shared: {
        label: "Shared Component",
        hint: "Create a reusable UI component in shared/components/ui",
        basePath: "shared/components/ui",
        subDirs: [],
      },
    },
  },
  {
    id: "component-based",
    label: "Component-Based",
    hint: "Classic, simple structure grouped by file type",
    dirs: [
      "components/ui",
      "components/layout",
      "components/shared",
      "hooks",
      "services",
      "utils",
      "lib",
      "types",
      "constants",
      "assets",
    ],
    generators: {
      component: {
        label: "UI Component",
        hint: "Create a component folder in components/ui",
        basePath: "components/ui",
        subDirs: [],
      },
      layout: {
        label: "Layout Component",
        hint: "Create a layout component in components/layout",
        basePath: "components/layout",
        subDirs: [],
      },
      service: {
        label: "Service Module",
        hint: "Create a new service folder in services",
        basePath: "services",
        subDirs: [],
      },
      hook: {
        label: "Hook Module",
        hint: "Create a new hook folder in hooks",
        basePath: "hooks",
        subDirs: [],
      },
    },
  },
  {
    id: "fsd",
    label: "Feature-Sliced Design (FSD)",
    hint: "Standard layered architecture for large-scale applications",
    dirs: [
      "app/providers",
      "app/styles",
      "pages",
      "widgets",
      "features",
      "entities",
      "shared/ui",
      "shared/api",
      "shared/lib",
      "shared/config",
    ],
    generators: {
      feature: {
        label: "Feature Slice",
        hint: "Create a slice in features/ (ui, model, api)",
        basePath: "features",
        subDirs: ["ui", "model", "api"],
      },
      entity: {
        label: "Entity Slice",
        hint: "Create a slice in entities/ (ui, model, api)",
        basePath: "entities",
        subDirs: ["ui", "model", "api"],
      },
      widget: {
        label: "Widget Slice",
        hint: "Create a slice in widgets/ (ui, model)",
        basePath: "widgets",
        subDirs: ["ui", "model"],
      },
      page: {
        label: "Page Slice",
        hint: "Create a slice in pages/ (ui, model)",
        basePath: "pages",
        subDirs: ["ui", "model"],
      },
    },
  },
];
