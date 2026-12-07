import { fileURLToPath } from "node:url";
import { defineConfig } from "vitepress";

// The banner is read from docs/assets, so the image has one source in the repo.
const repoRoot = fileURLToPath(new URL("../..", import.meta.url));

export default defineConfig({
  title: "Grillmester",
  description:
    "Sett opp Grillmester i GitHub Copilot-appen, for designere og utviklere i Nav",
  lang: "nb-NO",
  base: "/grillmester/",
  vite: {
    server: {
      fs: { allow: [repoRoot] },
    },
  },
  themeConfig: {
    nav: [
      { text: "Oppsett", link: "/oppsett" },
      { text: "For designere", link: "/designer" },
      { text: "For utviklere", link: "/utvikler" },
      { text: "MCP-servere", link: "/mcp" },
    ],

    sidebar: [
      {
        text: "Kom i gang",
        items: [
          { text: "Sett opp Copilot-appen", link: "/oppsett" },
          { text: "For designere", link: "/designer" },
          { text: "For utviklere", link: "/utvikler" },
        ],
      },
      {
        text: "Oppslag",
        items: [
          { text: "MCP-servere", link: "/mcp" },
          { text: "Når noe ikke virker", link: "/feilsoking" },
        ],
      },
    ],

    socialLinks: [
      { icon: "github", link: "https://github.com/navikt/grillmester" },
    ],

    editLink: {
      pattern: "https://github.com/navikt/grillmester/edit/main/site/:path",
      text: "Rediger denne siden",
    },

    footer: {
      message: "Grillmester vedlikeholdes av Team eSyfo for Nav",
    },

    outline: {
      level: [2, 3],
      label: "På denne siden",
    },

    docFooter: {
      prev: "Forrige side",
      next: "Neste side",
    },

    darkModeSwitchLabel: "Utseende",
    lightModeSwitchTitle: "Bytt til lyst tema",
    darkModeSwitchTitle: "Bytt til mørkt tema",
    sidebarMenuLabel: "Meny",
    returnToTopLabel: "Til toppen",
    skipToContentLabel: "Hopp til innhold",
    externalLinkIcon: true,

    notFound: {
      title: "Fant ikke siden",
      quote: "Siden kan ha fått ny adresse, eller lenken kan være feil.",
      linkLabel: "Gå til forsiden",
      linkText: "Til forsiden",
    },

    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "Søk",
            buttonAriaLabel: "Søk",
          },
          modal: {
            displayDetails: "Vis detaljert liste",
            resetButtonTitle: "Nullstill søk",
            backButtonTitle: "Lukk søk",
            noResultsText: "Ingen treff for",
            footer: {
              selectText: "velg",
              navigateText: "naviger",
              closeText: "lukk",
            },
          },
        },
      },
    },
  },
});
