import "./globals.css";
import ClientLayout from "../components/ClientLayout";

export const metadata = {
  title: "DOM Visualizer",
  description: "A tool for visualizing DOM structures",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
