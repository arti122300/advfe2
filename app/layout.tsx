import "./globals.css";
import { Lato } from "next/font/google";
import TanstackProvider from "./TanstackProvider";
import ReduxProvider from "./store/ReduxProvider";

const lato = Lato({
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={lato.className}>
      <body>
        <ReduxProvider>
          <TanstackProvider>{children}</TanstackProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
