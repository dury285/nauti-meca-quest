import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

export default function Training() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <Sidebar />
          
          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h1 className="text-2xl font-bold text-slate-800 mb-4">Entraînement Physique</h1>
              <p className="text-slate-600">
                Cette page sera bientôt disponible avec votre programme d'entraînement complet selon les standards militaires français.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
