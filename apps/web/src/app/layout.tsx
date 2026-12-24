import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tukwenda | Agenda de marcações online",
  description:
    "O Tukwenda permite que os teus clientes agendem marcações contigo em qualquer lugar e a qualquer momento, de forma autónoma, sem necessidade de telefonar ou enviar mensagem.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-AO" className="h-full antialiased">
      <body suppressHydrationWarning className="h-full overflow-hidden">
        {children}
      </body>
    </html>
  );
}
