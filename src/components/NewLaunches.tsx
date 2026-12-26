import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Check, Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuoteCart } from "@/contexts/QuoteCartContext";
import vianovaLogo from "@/assets/logo-vianova.jpg";

type Launch = {
  title: string;
  brand: string;
  model?: string;
  category: string;
  image: string;
  description: string;
  specs: string[];
  href?: string;
  datasheet?: { url: string; filename: string };
};

const launches: Launch[] = [
  {
    title: "Micsig CP2100B AC/DC Current Probe",
    brand: "Micsig",
    model: "CP2100B",
    category: "AC/DC Current Probes",
    image: "/micsig-probes/cp2100b-main.png",
    description: "Low-frequency oscilloscope current probe with DC to 2.5 MHz bandwidth, selectable 10 A / 100 A peak ranges, BNC output and 13 mm jaw opening.",
    specs: ["DC to 2.5 MHz bandwidth", "10 A / 100 A peak ranges", "0.1 V/A or 0.01 V/A sensitivity", "13 mm conductor diameter, BNC output"],
    href: "/products/micsig-cp2100b",
  },
  {
    title: "Micsig DP7002 Differential Probe",
    brand: "Micsig",
    model: "DP7002",
    category: "High-Voltage Differential Probes",
    image: "/micsig-probes/dp7000-series.png",
    description: "200 MHz high-voltage differential probe with 100X / 1000X attenuation, up to 7 kV differential range and overload warning.",
    specs: ["200 MHz bandwidth", "100X / 1000X attenuation", "700 V / 7000 V maximum differential range", "120 MΩ / 0.78 pF differential input"],
    href: "/products/micsig-dp7002",
  },
  {
    title: "Micsig DP7000 Differential Probe",
    brand: "Micsig",
    model: "DP7000",
    category: "High-Voltage Differential Probes",
    image: "/micsig-probes/dp7000-series.png",
    description: "100 MHz high-voltage differential probe with 100X / 1000X attenuation, up to 7 kV differential range and overload warning.",
    specs: ["100 MHz bandwidth", "100X / 1000X attenuation", "700 V / 7000 V maximum differential range", "120 MΩ / 0.78 pF differential input"],
    href: "/products/micsig-dp7000",
  },
  {
    title: "UNI-T UTR2830E LCR Meter",
    brand: "UNI-T",
    model: "UTR2830E",
    category: "LCR Meters",
    image: "/assets/products/uni-t/utr2830e.png",
    description: "Benchtop LCR meter for component measurement and production QA, with test frequencies up to 100 kHz, dual-parameter display and interfaces for automated test systems.",
    specs: ["100 kHz maximum test frequency", "0.05% LCRZ basic accuracy", "Up to 80 readings per second", "RS232, HANDLER, LAN and USB"],
    href: "/products/unit-utr2830e",
  },
  {
    title: "UNI-T UT3200+ Series Multi-Channel Temperature Data Logger",
    brand: "UNI-T",
    model: "UT3208+ / UT3216+ / UT3224+ / UT3232+ / UT3240+ / UT3248+",
    category: "Temperature Data Loggers",
    image: "/assets/products/uni-t/ut3200-series.png",
    description: "Multi-channel temperature logger series for simultaneous thermocouple measurements, with model options from 8 to 48 channels, on-screen trend views and USB data export.",
    specs: ["8, 16, 24, 32, 40 or 48 channels by model", "J, K, T, E, S, N, B and R thermocouple types", "4.3-inch colour LCD; 0.01 °C resolution", "USB Host, RS-232C, LAN; RS-485 optional"],
    href: "/products/unit-ut3200-series",
  },
  {
    title: "ViaNova High-Power DC Power Supplies (Made in India)",
    brand: "ViaNova",
    model: "Configurable series",
    category: "High-Power DC Power Supplies",
    image: vianovaLogo,
    description: "Made-in-India high-power DC supply range for applications that need a configurable voltage and current output. Review the supplied selection guide for available ratings and request a quotation for the required configuration.",
    specs: ["High-power DC output configurations", "Ratings and model options in the selection guide", "Made in India", "Configuration support by application"],
    href: "/products/vianova-high-power-dc-supplies",
  },
  {
    title: "ViaNova VARIAC (Variable AC Voltage Source)",
    brand: "ViaNova",
    model: "Variable output",
    category: "AC Voltage Sources",
    image: vianovaLogo,
    description: "Variable AC voltage source for controlled voltage adjustment during electrical testing, servicing and laboratory work. Ask ViaNova to help select an appropriate rating and configuration for the application.",
    specs: ["Continuously adjustable AC output", "Model-specific voltage and current ratings", "Available in configurations for bench or industrial use", "Request a quote for rating and configuration"],
    href: "/products/vianova-variac",
  },
];
const launchBrandLogos: Record<string, string> = {
  FLIR: "/brand-logos/teledyne-flir.svg",
  Micsig: "/brand-logos/micsig.webp",
  "UNI-T": "/brand-logos/uni-t.svg",
  Hantek: "/brand-logos/hantek.png",
  Testo: "/brand-logos/testo.svg",
  Weller: "/brand-logos/weller.svg",
};


const NewLaunches = () => {
  const { addItem, hasItem } = useQuoteCart();

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            Featured Products
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3 mb-4 text-foreground">Featured Products</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore selected products from ViaNova and our trusted measurement brands
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {launches.map((item, index) => {
            const added = hasItem(item.title);
            return (
              <article
                key={item.title}
                className="group flex flex-col rounded-2xl border border-border bg-card overflow-hidden shadow-elegant hover:shadow-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-52 bg-muted">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    loading="eager"
                    fetchPriority={index < 3 ? "high" : "auto"}
                    decoding="async"
                    className="w-full h-full object-contain p-5 group-hover:scale-105 transition-transform duration-500"
                    onError={(event) => {
                      const image = event.currentTarget;
                      image.onerror = null;
                      image.src = launchBrandLogos[item.brand] ?? "/placeholder.svg";
                      image.alt = `${item.brand} logo for ${item.title}`;
                      image.classList.add("object-contain", item.brand === "Hantek" ? "bg-slate-800" : "bg-white");
                    }}
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-semibold shadow-md">
                    New
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-6">
                  <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                    {item.brand}
                    {item.model ? ` · Model ${item.model}` : ""} · {item.category}
                  </span>
                  <h3 className="text-lg font-bold mt-2 text-foreground">
                    {item.href ? (
                      <Link to={item.href} className="hover:text-secondary transition-colors">
                        {item.title}
                      </Link>
                    ) : (
                      item.title
                    )}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.description}</p>

                  <ul className="mt-4 space-y-2">
                    {item.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2 text-sm text-foreground">
                        <Check className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-border flex flex-wrap gap-3">
                    <Button asChild size="sm" className="bg-accent hover:bg-accent-light text-accent-foreground font-semibold">
                      <Link to={item.href ?? `/inquiry?product=${encodeURIComponent(item.title)}`} aria-label={`View details for ${item.title}`}>
                        View Details
                        <ArrowRight className="ml-1.5 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addItem(item.title)}
                      disabled={added}
                      aria-label={`Add ${item.title} to quote request`}
                    >
                      {added ? <Check className="mr-1.5 h-4 w-4" /> : <Plus className="mr-1.5 h-4 w-4" />}
                      {added ? "Added" : "Request Quote"}
                    </Button>
                    {item.datasheet && (
                      <Button asChild size="sm" variant="outline">
                        <a href={item.datasheet.url} download={item.datasheet.filename} aria-label={`Download ${item.brand} ${item.model} datasheet`}>
                          <Download className="h-4 w-4" /> Datasheet
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewLaunches;
