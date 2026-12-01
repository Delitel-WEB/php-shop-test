import "./globals.css";
import Header from "@/components/Header/Header";

export const metadata = {
  title: "Shop",
};

export default function RootLayout({ children }) {
  return (
    <html className="dark" data-theme="dark" lang="ru">
      <body>
        <Header/>
        <div className="content">
          {children}
        </div>
      </body>
    </html>
  );
}
