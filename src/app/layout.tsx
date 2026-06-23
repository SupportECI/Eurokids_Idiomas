import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'Eurokids Online — El inglés online que sí funciona',
  description:
    'Clases de inglés en vivo para niños de 5 a 13 años. Grupos de máximo 10 alumnos. Método basado en neuroeducación.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
