import "./globals.css";
import { AuthProvider } from "./AuthContext";

export const metadata = {
  title: "Auth App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
