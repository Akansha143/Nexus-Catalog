import { useState } from "react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage";

export default function App() {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleItemClick = (item) => {
    setSelectedItem(item);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Called by DetailPage — category tells us where to scroll back to
  const handleBack = (category) => {
    setSelectedItem(null);
    // After state update, scroll to that category's section
    if (category) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(`cat-${category}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 80);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar
        showBack={!!selectedItem}
        onBack={() => handleBack(selectedItem?.category)}
        currentCategory={selectedItem?.category}
      />
      {selectedItem ? (
        <DetailPage item={selectedItem} onBack={handleBack} />
      ) : (
        <HomePage onItemClick={handleItemClick} />
      )}
    </>
  );
}
