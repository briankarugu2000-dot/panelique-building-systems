import React, { useState } from "react";
import Header from "./components/Header";
import LandingView from "./components/LandingView";
import ComparisonView from "./components/ComparisonView";
import ProductCatalogView from "./components/ProductCatalogView";
import QuoteCenterView from "./components/QuoteCenterView";
import Footer from "./components/Footer";

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>("solutions");
  const [preSelectedQuoteCategory, setPreSelectedQuoteCategory] = useState<string>("");

  const handleNavigateToQuote = (preSelectedProduct?: string) => {
    if (preSelectedProduct) {
      setPreSelectedQuoteCategory(preSelectedProduct);
    } else {
      setPreSelectedQuoteCategory("");
    }
    setCurrentTab("quote");
  };

  const handleNavigateToCompare = () => {
    setCurrentTab("compare");
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-container-low text-industrial-charcoal font-sans selection:bg-safety-orange selection:text-white">
      {/* Dynamic Header */}
      <Header currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {currentTab === "solutions" && (
          <LandingView 
            onNavigateToQuote={() => handleNavigateToQuote()} 
            onNavigateToCompare={handleNavigateToCompare} 
          />
        )}
        
        {currentTab === "compare" && (
          <ComparisonView 
            onNavigateToQuote={() => handleNavigateToQuote()} 
          />
        )}

        {currentTab === "products" && (
          <ProductCatalogView 
            onNavigateToQuote={(category) => handleNavigateToQuote(category)} 
          />
        )}

        {currentTab === "quote" && (
          <QuoteCenterView 
            preSelectedCategory={preSelectedQuoteCategory} 
          />
        )}
      </main>

      {/* Footplate */}
      <Footer setCurrentTab={setCurrentTab} />
    </div>
  );
}
