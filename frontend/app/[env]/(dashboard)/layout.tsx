// layout.tsx or _app.tsx
import { TemperatureProvider } from "./home/TemperatureContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <TemperatureProvider>{children}</TemperatureProvider>;
}
