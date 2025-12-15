import "./globals.css";
import Header from "@/components/header";

export const metadata = {
  title: "VetCare",
  description: "Evaluación y cuidado de mascotas con IA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900 antialiased min-h-screen">
        
        <Header />
        {children}
      </body>
    </html>
  );
}
