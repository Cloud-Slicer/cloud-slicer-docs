import type { ZudokuConfig, ZudokuPlugin } from "zudoku";
import { Button } from "zudoku/ui/Button.js";
import { FaDiscord, FaHome } from "react-icons/fa";
import { BiLogoGithub } from "react-icons/bi";

const posthogPlugin: ZudokuPlugin = {
  getHead: () => {
    return (
      <script>
        {/* Make sure to use the public API key for PostHog, this can be exposed to the client side */}
        {`
          !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]);var n=t;return function(){n.apply(t,arguments)}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
          posthog.init('phc_doSsmLWBGzV8KLLn6yVOhPnxOnl3DAdXh4Z7u0VQ9g7', {api_host: 'https://us.i.posthog.com'});
        `}
      </script>
    );
  },
};

const config: ZudokuConfig = {
  // Canonical URLs and sitemap entries are built from this origin.
  canonicalUrlOrigin: "https://docs.cloudslicer3d.com",
  site: {
    title: "Cloud Slicer Documentation",
    logo: {
      src: { light: "/logo-light.svg", dark: "/logo-dark.svg" },
      alt: "Cloud Slicer Docs",
      width: "250px",
    },
    banner: {
      message: (
        <div className="flex justify-center items-center gap-2">
          Welcome to the Cloud Slicer's BETA Documentation! 🧪
        </div>
      ),
      dismissible: true,
    },
  },
  theme: {
    // Matches cloudslicer3d.com: monochrome neutrals with one electric-blue
    // accent (links, the active page, focus and selection), flat surfaces.
    fonts: {
      sans: {
        url: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&display=swap",
        fontFamily: "Archivo, sans-serif",
      },
      mono: {
        url: "https://fonts.googleapis.com/css2?family=Martian+Mono:wght@400;500;600&display=swap",
        fontFamily: "'Martian Mono', monospace",
      },
    },
    customCss: {
      ":root": {
        "--background": "#ffffff",
        "--foreground": "#0a0a0a",
        "--card": "#fafafa",
        "--card-foreground": "#0a0a0a",
        "--popover": "#ffffff",
        "--popover-foreground": "#0a0a0a",
        "--primary": "#2563eb",
        "--primary-foreground": "#ffffff",
        "--secondary": "#f4f4f5",
        "--secondary-foreground": "#0a0a0a",
        "--muted": "#f5f5f5",
        "--muted-foreground": "#737373",
        "--accent": "#f4f4f5",
        "--accent-foreground": "#0a0a0a",
        "--destructive": "#dc2626",
        "--destructive-foreground": "#ffffff",
        "--border": "#e5e5e5",
        "--input": "#e5e5e5",
        "--ring": "#2563eb",
        "--chart-1": "#2563eb",
        "--chart-2": "#525252",
        "--chart-3": "#a3a3a3",
        "--chart-4": "#d4d4d4",
        "--chart-5": "#e5e5e5",
        "--radius": "0.625rem",
        "--sidebar": "#fafafa",
        "--sidebar-foreground": "#0a0a0a",
        "--sidebar-primary": "#2563eb",
        "--sidebar-primary-foreground": "#ffffff",
        "--sidebar-accent": "#f0f0f0",
        "--sidebar-accent-foreground": "#0a0a0a",
        "--sidebar-border": "#e5e5e5",
        "--sidebar-ring": "#2563eb",
        // Flat: surfaces are separated by hairline borders, not shadows.
        "--shadow-2xs": "0 0 #0000",
        "--shadow-xs": "0 0 #0000",
        "--shadow-sm": "0 0 #0000",
        "--shadow": "0 0 #0000",
        "--shadow-md": "0 0 #0000",
        "--shadow-lg": "0 0 #0000",
        "--shadow-xl": "0 0 #0000",
        "--shadow-2xl": "0 0 #0000",
        "--letter-spacing": "0em",
        "--spacing": "0.25rem",
        "--tracking-normal": "0em",
        "--tracking-tighter": "calc(var(--tracking-normal) - 0.05em)",
        "--tracking-tight": "calc(var(--tracking-normal) - 0.025em)",
        "--tracking-wide": "calc(var(--tracking-normal) + 0.025em)",
        "--tracking-wider": "calc(var(--tracking-normal) + 0.05em)",
        "--tracking-widest": "calc(var(--tracking-normal) + 0.1em)",
        // Zudoku's main.css derives --radius-sm/md/lg/xl from --radius but not
        // --radius-2xl, so without this Frame's rounded-2xl wrapper doesn't
        // track FramePanel's rounded-xl.
        "--radius-2xl": "calc(var(--radius) + 8px)",
      },
      ".dark": {
        "--background": "#0f0f0f",
        "--foreground": "#ededed",
        "--card": "#161616",
        "--card-foreground": "#ededed",
        "--popover": "#1c1c1c",
        "--popover-foreground": "#ededed",
        "--primary": "#3b82f6",
        "--primary-foreground": "#ffffff",
        "--secondary": "#1f1f1f",
        "--secondary-foreground": "#ededed",
        "--muted": "#1c1c1c",
        "--muted-foreground": "#a1a1a1",
        "--accent": "#232323",
        "--accent-foreground": "#ededed",
        "--destructive": "#ef4444",
        "--destructive-foreground": "#ffffff",
        "--border": "#262626",
        "--input": "#2e2e2e",
        "--ring": "#3b82f6",
        "--chart-1": "#3b82f6",
        "--chart-2": "#d4d4d4",
        "--chart-3": "#a3a3a3",
        "--chart-4": "#525252",
        "--chart-5": "#262626",
        "--sidebar": "#121212",
        "--sidebar-foreground": "#ededed",
        "--sidebar-primary": "#3b82f6",
        "--sidebar-primary-foreground": "#ffffff",
        "--sidebar-accent": "#1f1f1f",
        "--sidebar-accent-foreground": "#ededed",
        "--sidebar-border": "#222222",
        "--sidebar-ring": "#3b82f6",
        // Flat: surfaces are separated by hairline borders, not shadows.
        "--shadow-2xs": "0 0 #0000",
        "--shadow-xs": "0 0 #0000",
        "--shadow-sm": "0 0 #0000",
        "--shadow": "0 0 #0000",
        "--shadow-md": "0 0 #0000",
        "--shadow-lg": "0 0 #0000",
        "--shadow-xl": "0 0 #0000",
        "--shadow-2xl": "0 0 #0000",
      },
      // Zudoku colors PATCH method labels purple; use orange instead.
      ".text-purple-400, .text-purple-600": {
        color: "oklch(64.6% 0.222 41.116)",
      },
      ".dark .text-purple-400, .dark .dark\\:text-purple-600": {
        color: "oklch(75% 0.183 55.934)",
      },
      "@layer base": {
        body: {
          "letter-spacing": "var(--tracking-normal)",
        },
        // Open body copy up a little: docs paragraphs read cramped with the
        // default tracking, so give running text a touch more word spacing.
        ".prose p, .prose li": {
          "word-spacing": "0.05em",
          "line-height": "1.8",
        },
      },
    },
  },
  search: {
    type: "pagefind",
    // Optional: Maximum number of sub results per page
    maxSubResults: 3,
    // Optional: Configure search result ranking (defaults shown below)
    ranking: {
      termFrequency: 0.8,
      pageLength: 0.6,
      termSimilarity: 1.2,
      termSaturation: 1.2,
    },
  },
  navigation: [
    {
      type: "category",
      label: "Documentation",
      icon: "book",
      items: [
        {
          type: "doc",
          label: "Quick Start",
          icon: "rocket",
          file: "quick-start",
        },
        {
          type: "category",
          label: "Introduction",
          icon: "book-marked",
          link: "introduction/overview",
          items: [
            {
              type: "doc",
              label: "Overview",
              icon: "book-open",
              file: "introduction/overview",
            },
            {
              type: "doc",
              label: "Core Concepts",
              icon: "shapes",
              file: "introduction/core-concepts",
            },
            {
              type: "doc",
              label: "Authentication",
              icon: "lock",
              file: "introduction/authentication",
            },
            {
              type: "doc",
              label: "Webhooks",
              icon: "webhook",
              file: "introduction/webhooks",
            },
          ],
        },
        {
          type: "category",
          label: "Guides",
          icon: "book-open-text",
          link: "guides/managing-files",
          items: [
            {
              type: "doc",
              label: "Managing Files",
              icon: "file",
              file: "guides/managing-files",
            },
            {
              type: "doc",
              label: "Creating Quotes",
              icon: "receipt",
              file: "guides/creating-quotes",
            },
            {
              type: "doc",
              label: "Orders",
              icon: "shopping-cart",
              file: "guides/orders",
            },
          ],
        },
        {
          type: "category",
          label: "Troubleshooting",
          icon: "hammer",
          link: "troubleshooting/cors-issues",
          items: [
            {
              type: "doc",
              label: "CORS Errors",
              icon: "lock",
              file: "troubleshooting/cors-issues",
            },
            {
              type: "doc",
              label: "three.js Model Preview",
              icon: "box",
              file: "troubleshooting/threejs-model-preview",
            },
          ],
        },
        {
          type: "link",
          icon: "code",
          badge: {
            label: "new",
            color: "green",
          },
          label: "API Playground",
          to: "/api",
        },
        {
          type: "link",
          icon: "file-text",
          label: "Swagger Docs (Legacy)",
          to: "https://api.cloudslicer3d.com/docs",
          target: "_blank",
        },
        {
          type: "category",
          label: "Security & Privacy",
          icon: "shield-check",
          link: "security/data-storage-and-retention",
          items: [
            {
              type: "doc",
              label: "Data Storage & Retention",
              icon: "database",
              file: "security/data-storage-and-retention",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "API Docs",
      icon: "code",
      items: [
        {
          type: "link",
          icon: "play",
          badge: {
            label: "New",
            color: "blue",
          },
          label: "API Playground",
          to: "/api",
        },
      ],
    },
  ],
  plugins: [posthogPlugin],
  redirects: [{ from: "/", to: "/introduction/overview" }],
  sitemap: {
    siteUrl: "https://docs.cloudslicer3d.com",
  },
  apis: [
    {
      type: "file",
      input: "./apis/openapi.json",
      path: "/api",
      options: {
        disableSecurity: false,
      },
    },
  ],
  docs: {
    files: "/pages/**/*.{md,mdx}",
    publishMarkdown: true,
    llms: {
      llmsTxt: true,
      llmsTxtFull: true,
    },
    defaultOptions: {
      copyPage: true,
      suggestEdit: {
        url: "https://github.com/Cloud-Slicer/cloud-slicer-docs",
        text: "Edit this page",
      },
    },
  },
  slots: {
    "head-navigation-end": () => (
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" asChild>
          <a
            href="https://github.com/Cloud-Slicer/cloud-slicer-docs"
            target="_blank"
          >
            <BiLogoGithub className="size-5" />
          </a>
        </Button>
        <Button variant="ghost" size="icon" asChild>
          <a href="https://discord.gg/CVmtSMVmVs" target="_blank">
            <FaDiscord className="size-5" />
          </a>
        </Button>
        <div className="h-8 mr-2 border-l border-[0.5px] border-white-400 dark:border-gray-500" />
        <Button variant="ghost" size="icon" asChild>
          <a href="https://cloudslicer3d.com" target="_blank">
            <FaHome className="size-5" />
          </a>
        </Button>
      </div>
    ),
  },
  metadata: {
    title: "%s | Cloud Slicer Docs",
    description:
      "The official documentation for Cloud Slicer's API and services.  These docs cover everything from getting started to advanced usage of Cloud Slicer's powerful 3D printing software tools.",
    logo: "/logo-light.svg",
    favicon: "/images/favicon.ico",
    applicationName: "Cloud Slicer Docs",
    referrer: "no-referrer",
    keywords: [
      "3D Printing",
      "Cloud Slicer docs",
      "Instant quotes",
      "3D Printing Business",
    ],
  },
};

export default config;
