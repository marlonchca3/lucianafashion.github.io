import { europaGrotesk } from "@/components/CoverVideo";
import "./globals.css";
import { Sirin_Stencil } from "next/font/google";

export const sirinStencil = Sirin_Stencil({
  subsets: ["latin"],
  weight: "400",
});
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <title>LUCIANA FASHION</title>
        <meta
          name="description"
          content="Descubre LUCIANA FASHION: moda con estilo, prendas para cada ocasión y las últimas novedades. Visítanos en la Galería Mesa Redonda, puesto B123, Las Malvinas."
        />
      </head>
      <body className={europaGrotesk.className}>{children}</body>
    </html>
  );
}
