import "./globals.css";

export const metadata = {
  title: "Shop",
};

export default function RootLayout({ children }) {
  return (
    <html className="dark" data-theme="dark" lang="ru">
      <body>{children}</body>
    </html>
  );
}
