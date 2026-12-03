import "./globals.css";

export const metadata = {
  title: "MarketOpt – Intelligent Marketing Budget Optimization and ROI Prediction System",
  description: "Autonomous commercial SaaS platform for data-driven marketing budget allocation, cost-per-click forecasting, customer growth prediction, and revenue & ROI analysis.",
  keywords: "Marketing Budget Optimizer, ROAS Calculator, Marketing ROI Prediction, Marketing Analytics SaaS",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full bg-[#F4F2EF] text-[#242424] antialiased">
        {children}
      </body>
    </html>
  );
}
