import { useCallback, useState } from "react";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TickerBar } from "./components/TickerBar";
import { StatsBand } from "./components/StatsBand";
import { MarketsSection } from "./components/MarketsSection";
import { OpportunitiesSection } from "./components/OpportunitiesSection";
import { MarketUniverseSection } from "./components/MarketUniverseSection";
import { AnalyticsSection } from "./components/AnalyticsSection";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { GetStartedModal } from "./components/GetStartedModal";
import { useMarketData } from "./data/market";
import { NAV_IDS, scrollToId, useActiveSection } from "./lib/nav";

export default function App() {
  const { quotes, opportunities, ticker, lastUpdate } = useMarketData();
  const [modalOpen, setModalOpen] = useState(false);
  const [exchangeFilter, setExchangeFilter] = useState("all");
  const active = useActiveSection(NAV_IDS);

  const openModal = useCallback(() => setModalOpen(true), []);
  const closeModal = useCallback(() => setModalOpen(false), []);
  const selectExchange = useCallback((id: string) => {
    setExchangeFilter(id);
    scrollToId("markets");
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-white text-ink-900">
        <Header active={active} onGetStarted={openModal} />
        <main>
          <Hero onGetStarted={openModal} />
          <TickerBar items={ticker} />
          <StatsBand />
          <MarketsSection
            quotes={quotes}
            exchangeFilter={exchangeFilter}
            onExchangeFilter={setExchangeFilter}
            lastUpdate={lastUpdate}
          />
          <OpportunitiesSection opportunities={opportunities} lastUpdate={lastUpdate} />
          <MarketUniverseSection quotes={quotes} onSelectExchange={selectExchange} />
          <AnalyticsSection opportunities={opportunities} quotes={quotes} />
          <AboutSection onGetStarted={openModal} />
        </main>
        <Footer />
        <GetStartedModal open={modalOpen} onClose={closeModal} />
      </div>
    </ErrorBoundary>
  );
}
