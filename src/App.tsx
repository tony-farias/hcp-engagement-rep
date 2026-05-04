import { IpadFrame } from "./components/IpadFrame";
import { VaultShell } from "./components/VaultShell";
import { RepView } from "./components/RepView";

export default function App() {
  const role = "rep" as const;

  return (
    <div className="min-h-screen flex flex-col items-center py-10 px-6">
      <header className="w-full max-w-6xl mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-databricks-orange font-semibold">
              Databricks · Life Sciences Commercial · Sales Rep
            </div>
            <h1 className="text-2xl font-semibold text-databricks-navy">
              Embedded App + Genie inside Veeva Vault CRM — Sales Rep
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-2xl">
              One Databricks lakehouse, one App framework. The rep persona binds to the rep_view governed slice — HCP-aggregate suspect signals, CMS Open Payments, referral pathways, and pre-call brief.
            </p>
          </div>
          <PersonaPill />
        </div>
      </header>

      <IpadFrame>
        <VaultShell role={role}>
          <RepView />
        </VaultShell>
      </IpadFrame>

      <footer className="w-full max-w-6xl mt-6 text-[11px] text-slate-500 flex items-center justify-between">
        <div>
          <span className="font-semibold text-databricks-navy">Compliance envelope:</span> patient-level scoring stays
          in-tenant; rep view is HCP-aggregate, k-anonymity ≥ 11, every Genie query audited in Unity Catalog.
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-databricks-mint rounded-full animate-pulse" />
          <span>Lakehouse connected · Commercial governed view</span>
        </div>
      </footer>
    </div>
  );
}

function PersonaPill() {
  return (
    <div className="bg-white rounded-full border border-slate-200 p-1 flex shadow-sm">
      <span className="px-4 py-1.5 rounded-full text-sm font-medium bg-databricks-orange text-white shadow">
        Sales Rep
      </span>
    </div>
  );
}
