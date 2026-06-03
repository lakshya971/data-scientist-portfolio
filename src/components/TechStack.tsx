import "./styles/TechStack.css";

/* ──────────────────────────────────────────────
   Tech-stack data — Data Science + Full Stack
   ────────────────────────────────────────────── */
type TechItem = {
  name: string;
  category: string;
  body: string;
  img: string;
};

const techItems: TechItem[] = [
  // ── Data Science ──
  {
    name: "Python",
    category: "Data Science",
    body: "Core language for ML, analytics, and automation pipelines.",
    img: "/images/python.png",
  },
  {
    name: "TensorFlow",
    category: "Deep Learning",
    body: "Production-grade deep learning framework for neural networks.",
    img: "/images/tensorflow.png",
  },
  {
    name: "Pandas",
    category: "Data Science",
    body: "Fast, flexible data manipulation and analysis library.",
    img: "/images/pandas.png",
  },
  {
    name: "NumPy",
    category: "Data Science",
    body: "Numerical computing backbone for scientific Python.",
    img: "/images/numpy.png",
  },
  {
    name: "Matplotlib",
    category: "Visualization",
    body: "Publication-quality charts and data visualizations.",
    img: "/images/matplotlib.png",
  },
  {
    name: "Tableau",
    category: "BI & Analytics",
    body: "Interactive dashboards and business intelligence.",
    img: "/images/tableau.png",
  },
  {
    name: "MySQL",
    category: "Database",
    body: "Relational database for structured data queries.",
    img: "/images/mysql.png",
  },
  {
    name: "Excel",
    category: "Analytics",
    body: "Spreadsheet analytics, pivot tables, and reporting.",
    img: "/images/excel.png",
  },
  {
    name: "AWS",
    category: "Cloud",
    body: "Cloud infrastructure for scalable ML deployments.",
    img: "/images/aws.png",
  },
  // ── Full Stack ──
  {
    name: "React",
    category: "Frontend",
    body: "Component-driven UI library for interactive web apps.",
    img: "/images/react.png",
  },
  {
    name: "Next.js",
    category: "Framework",
    body: "Full-stack React framework with SSR and API routes.",
    img: "/images/next.png",
  },
  {
    name: "Node.js",
    category: "Backend",
    body: "Server-side JavaScript runtime for scalable APIs.",
    img: "/images/node.png",
  },
  {
    name: "Express",
    category: "Backend",
    body: "Minimalist Node.js framework for RESTful services.",
    img: "/images/icons8-express-js-50.png",
  },
  {
    name: "TypeScript",
    category: "Language",
    body: "Typed superset of JavaScript for robust codebases.",
    img: "/images/icons8-typescript-96.png",
  },
  {
    name: "JavaScript",
    category: "Language",
    body: "The language of the web — dynamic and versatile.",
    img: "/images/icons8-javascript-48.png",
  },
  {
    name: "MongoDB",
    category: "Database",
    body: "NoSQL document database for flexible data models.",
    img: "/images/icons8-mongo-db-48.png",
  },
  {
    name: "Git",
    category: "DevOps",
    body: "Distributed version control for collaborative workflows.",
    img: "/images/git.png",
  },
  {
    name: "GitHub",
    category: "DevOps",
    body: "Code hosting, CI/CD pipelines, and collaboration.",
    img: "/images/github.png",
  },
];

/* ──────────────────────────────────────────────
   Split items into 4 columns
   ────────────────────────────────────────────── */
const chunkSize = Math.ceil(techItems.length / 4);
const col1 = techItems.slice(0, chunkSize);
const col2 = techItems.slice(chunkSize, chunkSize * 2);
const col3 = techItems.slice(chunkSize * 2, chunkSize * 3);
const col4 = techItems.slice(chunkSize * 3);

/* ──────────────────────────────────────────────
   Card component
   ────────────────────────────────────────────── */
function MarqueeCard({ name, category, body, img }: TechItem) {
  return (
    <figure className="marquee-card">
      <div className="marquee-card-header">
        <img
          className="marquee-card-img"
          width={36}
          height={36}
          alt={name}
          src={img}
        />
        <div className="marquee-card-meta">
          <figcaption className="marquee-card-name">{name}</figcaption>
          <p className="marquee-card-category">{category}</p>
        </div>
      </div>
      <blockquote className="marquee-card-body">{body}</blockquote>
    </figure>
  );
}

/* ──────────────────────────────────────────────
   Marquee column — duplicates children for
   seamless infinite scroll
   ────────────────────────────────────────────── */
function MarqueeColumn({
  items,
  reverse = false,
  duration = "22s",
}: {
  items: TechItem[];
  reverse?: boolean;
  duration?: string;
}) {
  // Duplicate items so the animation loops seamlessly
  const doubled = [...items, ...items];

  return (
    <div className="marquee-column">
      <div
        className={`marquee-track-vertical${reverse ? " reverse" : ""}`}
        style={{ "--duration": duration } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <MarqueeCard key={`${item.name}-${i}`} {...item} />
        ))}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   Main export
   ────────────────────────────────────────────── */
const TechStack = () => {
  return (
    <div className="techstack-marquee">
      <h2>
        My <span>Techstack</span>
      </h2>

      <div className="marquee-3d-wrapper">
        <div className="marquee-3d-inner">
          <MarqueeColumn items={col1} duration="20s" />
          <MarqueeColumn items={col2} reverse duration="24s" />
          <MarqueeColumn items={col3} duration="18s" />
          <MarqueeColumn items={col4} reverse duration="22s" />
        </div>

        {/* Gradient fade overlays */}
        <div className="marquee-fade-top" />
        <div className="marquee-fade-bottom" />
        <div className="marquee-fade-left" />
        <div className="marquee-fade-right" />
      </div>
    </div>
  );
};

export default TechStack;
