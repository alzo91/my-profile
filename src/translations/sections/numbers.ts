/** Copy for the "numbers" section (docs/sdd/04-content.md). `en` must mirror `pt` exactly. */
import type { BeforeAfterStatId, CountStatId } from "@/content/numbers";

type CountText = {
  /** Appended to the formatted value, e.g. "+" or " mil+". */
  suffix: string;
  caption: string;
  context: string;
};

type BeforeAfterText = {
  before: string;
  after: string;
  /** Read by screen readers instead of the arrow. */
  srLabel: string;
  caption: string;
  context: string;
};

type NumbersDict = {
  eyebrow: string;
  items: Record<CountStatId, CountText> &
    Record<BeforeAfterStatId, BeforeAfterText>;
};

export const pt: NumbersDict = {
  eyebrow: "Números",
  items: {
    mobileYears: {
      suffix: "+",
      caption: "anos em mobile",
      context: "React Native · Flutter",
    },
    storeApps: {
      suffix: "+",
      caption: "apps publicados nas lojas",
      context: "Google Play · App Store",
    },
    nativeIntegrations: {
      suffix: "+",
      caption: "integrações com Native Modules",
      context: "Android (Java) · maquininha PagSeguro e boot",
    },
    cartItems: {
      suffix: "+",
      caption: "itens no carrinho, com filtro por metadados",
      context: "Fieldy",
    },
    reportTime: {
      before: "22 dias",
      after: "5 min",
      srLabel: "de 22 dias para 5 minutos",
      caption: "relatório crítico automatizado",
      context: "Rhemasystem · VB.NET + SQL Server",
    },
  },
};

export const en: typeof pt = {
  eyebrow: "Numbers",
  items: {
    mobileYears: {
      suffix: "+",
      caption: "years in mobile",
      context: "React Native · Flutter",
    },
    storeApps: {
      suffix: "+",
      caption: "apps published to the stores",
      context: "Google Play · App Store",
    },
    nativeIntegrations: {
      suffix: "+",
      caption: "Native Module integrations",
      context: "Android (Java) · PagSeguro terminal and boot",
    },
    cartItems: {
      suffix: "+",
      caption: "cart items, filtered by metadata",
      context: "Fieldy",
    },
    reportTime: {
      before: "22 days",
      after: "5 min",
      srLabel: "from 22 days to 5 minutes",
      caption: "critical report automated",
      context: "Rhemasystem · VB.NET + SQL Server",
    },
  },
};
