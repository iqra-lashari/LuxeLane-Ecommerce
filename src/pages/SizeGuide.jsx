
import { Link } from "react-router-dom";
import { Ruler, Shirt, Users, Baby } from "lucide-react";

const sizeGuides = [
  {
    title: "Women's Size Guide",
    description: "Find your perfect fit for dresses, tops and everyday wear.",
    icon: Shirt,
    headers: ["Size", "Bust (cm)", "Waist (cm)", "Hips (cm)"],
    rows: [
      ["XS", "80–84", "62–66", "86–90"],
      ["S", "85–89", "67–71", "91–95"],
      ["M", "90–94", "72–76", "96–100"],
      ["L", "95–101", "77–83", "101–107"],
      ["XL", "102–108", "84–90", "108–114"],
      ["XXL", "109–115", "91–97", "115–121"],
    ],
  },
  {
    title: "Men's Size Guide",
    description: "Choose the right size for shirts, T-shirts and casual wear.",
    icon: Users,
    headers: ["Size", "Chest (cm)", "Waist (cm)", "Hips (cm)"],
    rows: [
      ["S", "88–94", "76–81", "90–95"],
      ["M", "95–100", "82–87", "96–101"],
      ["L", "101–106", "88–93", "102–107"],
      ["XL", "107–112", "94–99", "108–113"],
      ["XXL", "113–118", "100–105", "114–119"],
    ],
  },
  {
    title: "Kids' Size Guide",
    description: "A simple sizing guide to help find comfortable kids' clothing.",
    icon: Baby,
    headers: ["Age", "Height (cm)", "Chest (cm)", "Waist (cm)"],
    rows: [
      ["2–3 Years", "92–98", "52–54", "50–52"],
      ["3–4 Years", "98–104", "54–56", "52–54"],
      ["4–5 Years", "104–110", "56–58", "54–55"],
      ["5–6 Years", "110–116", "58–60", "55–56"],
      ["7–8 Years", "122–128", "62–66", "57–59"],
      ["9–10 Years", "134–140", "68–72", "60–62"],
    ],
  },
];

function SizeGuide() {
  return (
    <main className="size-guide-page">

      <div className="size-guide-container">

        <Link to="/" className="size-guide-back">
          ← Back to Home
        </Link>

        <header className="size-guide-heading">
          <span>THE PERFECT FIT</span>

          <h1>Size Guide</h1>

          <p>
            Find your perfect fit with our easy-to-follow
            clothing size charts.
          </p>
        </header>

        <div className="size-guide-intro">
          <div className="size-guide-intro-icon">
            <Ruler size={30} />
          </div>

          <div>
            <h2>How to Measure</h2>
            <p>
              Use a measuring tape and measure around your body
              without pulling it too tight. Compare your measurements
              with the charts below to find your closest size.
            </p>
          </div>
        </div>

        <div className="size-guide-sections">

          {sizeGuides.map((guide) => {
            const Icon = guide.icon;

            return (
              <section
                className="size-guide-card"
                key={guide.title}
              >
                <div className="size-guide-card-heading">
                  <div className="size-guide-card-icon">
                    <Icon size={24} />
                  </div>

                  <div>
                    <h2>{guide.title}</h2>
                    <p>{guide.description}</p>
                  </div>
                </div>

                <div className="size-guide-table-wrapper">
                  <table className="size-guide-table">

                    <thead>
                      <tr>
                        {guide.headers.map((header) => (
                          <th key={header}>{header}</th>
                        ))}
                      </tr>
                    </thead>

                    <tbody>
                      {guide.rows.map((row, index) => (
                        <tr key={index}>
                          {row.map((value, i) => (
                            <td key={i}>{value}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>

                  </table>
                </div>
              </section>
            );
          })}

        </div>

        <div className="size-guide-note">
          <h3>Need Help Finding Your Size?</h3>
          <p>
            These charts provide approximate sample measurements.
            Actual sizing may vary depending on the product design
            and fit.
          </p>

          <Link to="/shop">
            Explore Our Collection →
          </Link>
        </div>

        <div className="size-guide-bottom">
          <Link to="/">← Back to Home</Link>
          <Link to="/shop">Continue Shopping →</Link>
        </div>

      </div>

    </main>
  );
}

export default SizeGuide;
