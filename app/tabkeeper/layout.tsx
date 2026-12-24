import { pageMetadata } from "../../lib/site-metadata";

export const metadata = pageMetadata({
  title: "TabKeeper — Free Chrome and Edge Tab Manager",
  description:
    "TabKeeper is a free AuraStudioZa extension for Chrome and Edge. Pin active tabs, archive idle tabs, and merge duplicates. Data stays on your device.",
  path: "/tabkeeper",
  keywords: [
    "TabKeeper",
    "Chrome tab manager",
    "Edge tab manager",
    "duplicate tab cleaner",
    "free browser extension",
    "AuraStudioZa TabKeeper",
  ],
});

export default function TabKeeperLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
