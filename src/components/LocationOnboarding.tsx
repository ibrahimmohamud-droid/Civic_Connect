import { MapPin, Navigation, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./Button";

export function LocationOnboarding() {
  const [visible, setVisible] = useState(false);
  const [manual, setManual] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("civicconnect_location") == null);
  }, []);

  const save = (value: string) => {
    localStorage.setItem("civicconnect_location", value);
    setVisible(false);
  };

  const skip = () => save("Not selected");

  const requestLocation = () => {
    if (!navigator.geolocation) {
      setManual(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => save("GPS: Nairobi area"),
      () => setManual(true),
      { enableHighAccuracy: false, timeout: 5000 }
    );
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <section className="relative w-full max-w-2xl rounded-[2rem] bg-white p-6 shadow-2xl">
        <button type="button" onClick={skip} className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Skip location setup">
          <X className="h-5 w-5" />
        </button>
        <div className="flex items-start gap-4">
          <div className="rounded-2xl bg-civic-mist p-3 text-civic-green">
            <MapPin className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-civic-green">Location preference</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight">Personalize nearby civic services</h2>
            <p className="mt-2 text-slate-600">
              CivicConnect can show nearby public projects, reports, offices, opportunities, and local statistics. Your choice is stored only in this browser for the prototype.
            </p>
          </div>
        </div>
        {!manual ? (
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button icon={Navigation} onClick={requestLocation}>Use my location</Button>
            <Button icon={Search} variant="secondary" onClick={() => setManual(true)}>Select manually</Button>
            <button type="button" onClick={skip} className="text-sm font-bold text-slate-500 hover:text-slate-900 sm:col-span-2">Explore without sharing a location</button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            <div className="grid gap-3 sm:grid-cols-3">
              <select className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-civic-blue">
                <option>Kenya</option>
              </select>
              <select className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-civic-blue">
                <option>Nairobi</option>
                <option>Mombasa</option>
                <option>Kisumu</option>
                <option>Nakuru</option>
              </select>
              <select className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-civic-blue">
                <option>Lang'ata</option>
                <option>Westlands</option>
                <option>Embakasi East</option>
                <option>Kasarani</option>
              </select>
            </div>
            <Button onClick={() => save("Kenya / Nairobi / Lang'ata")}>Save location preference</Button>
          </div>
        )}
      </section>
    </div>
  );
}
