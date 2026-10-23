import { useState } from "react";
import { Layout } from "./components/Layout";
import { UploadPage } from "./pages/UploadPage";
import { DashboardPage } from "./pages/DashboardPage";

type Tab = "upload" | "dashboard";

function App() {
  const [tab, setTab] = useState<Tab>("upload");
  return (
    <Layout activeTab={tab} onTabChange={setTab}>
      {tab === "upload" ? <UploadPage /> : <DashboardPage />}
    </Layout>
  );
}

export default App;
