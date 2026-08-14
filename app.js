/* ==========================================================================
   Physics Master - Mechanical Properties of Solids (Native React 18 Engine)
   ========================================================================== */

const { useState, useEffect, useRef, createElement: h } = React;

// --- Question Databank from Mechanical_Properties_of_Solids.json ---
const QUESTION_BANK = {
  intro: [
    {
      id: "intro-1",
      category: "5W1H Concept",
      question: "Which fundamental property of a solid body enables it to regain its original shape and size when deforming force is removed?",
      options: ["Plasticity", "Elasticity", "Compressibility", "Ductility"],
      correct: 1,
      hint: "Steel exhibits this property strongly compared to putty or mud.",
      explanation: "Elasticity is the intrinsic property by which a body tends to regain its original size and shape when applied force is removed."
    },
    {
      id: "intro-2",
      category: "Deformation",
      question: "Substances such as putty and mud undergo permanent deformation when applied force is removed. What is this property called?",
      options: ["Elasticity", "Plasticity", "Resilience", "Viscosity"],
      correct: 1,
      hint: "Permanent deformation indicates a lack of restoring force.",
      explanation: "Plasticity is the property of substances like putty and mud that undergo permanent deformation with zero restoring force."
    }
  ],
  terminology: [
    {
      id: "term-1",
      category: "Stress & Units",
      question: "What is the SI unit and dimensional formula of Stress?",
      options: [
        "N m⁻¹ and [M L T⁻²]",
        "N m⁻² (Pascal) and [M L⁻¹ T⁻²]",
        "N m and [M L² T⁻²]",
        "Dimensionless"
      ],
      correct: 1,
      hint: "Stress = Restoring Force / Area.",
      explanation: "Stress is restoring force per unit area (F/A). SI unit is N m⁻² or Pascal (Pa), with dimensions [M L⁻¹ T⁻²]."
    },
    {
      id: "term-2",
      category: "Strain",
      question: "Which statement regarding Strain is CORRECT according to NCERT Section 8.2?",
      options: [
        "Strain has SI units of Pascal.",
        "Strain is a vector quantity pointing in the direction of load.",
        "Strain is a dimensionless quantity with no units or dimensional formula.",
        "Strain is measured in N/m."
      ],
      correct: 2,
      hint: "Strain is fractional change in dimension.",
      explanation: "Strain = Change in dimension / Original dimension. Because it is a ratio of identical physical quantities, strain is dimensionless."
    },
    {
      id: "term-3",
      category: "Poisson's Ratio",
      question: "What does Poisson's ratio represent for a stretched wire?",
      options: [
        "Ratio of longitudinal strain to shearing strain",
        "Ratio of lateral strain to longitudinal strain",
        "Ratio of hydraulic stress to volume strain",
        "Ratio of stress to strain"
      ],
      correct: 1,
      hint: "Lateral contraction occurs perpendicular to longitudinal stretching.",
      explanation: "Poisson's ratio is defined as the ratio of lateral strain (fractional change in diameter Δd/d) to longitudinal strain (ΔL/L)."
    }
  ],
  skills: [
    {
      id: "skill-1",
      category: "Young's Modulus",
      question: "According to NCERT Physics Chapter 8, which material is MORE elastic in the scientific sense?",
      options: ["Rubber", "Steel", "Copper", "Wood"],
      correct: 1,
      hint: "Higher Young's modulus means greater elasticity (requires larger force for small strain).",
      explanation: "Steel has a higher Young's Modulus (~200 GPa) than rubber (~0.05 GPa). A material requiring greater force for a small strain is more elastic."
    },
    {
      id: "skill-2",
      category: "Shear Modulus Relation",
      question: "For most solid materials, what is the approximate relation between Shear Modulus (G) and Young's Modulus (Y)?",
      options: ["G ≈ 3 Y", "G ≈ Y / 3", "G ≈ Y / 2", "G = Y²"],
      correct: 1,
      hint: "Refer to NCERT Section 8.5.2.",
      explanation: "For most solid materials, shear modulus G is approximately one-third of Young's modulus (G ≈ Y/3)."
    },
    {
      id: "skill-3",
      category: "Bulk Modulus & Phase",
      question: "Which phase of matter has the HIGHEST bulk modulus (least compressible)?",
      options: ["Gases (e.g. Air at STP)", "Liquids (e.g. Water)", "Solids (e.g. Steel)", "Vapors"],
      correct: 2,
      hint: "Solids resist volume compression most strongly due to tight interatomic bonds.",
      explanation: "Solids have the highest Bulk Modulus (Steel B = 160 GPa, Water B = 2.2 GPa, Air B = 0.0001 GPa). Compressibility k = 1/B."
    }
  ],
  connectomics: [
    {
      id: "conn-1",
      category: "Structural Design",
      question: "For a structural beam loaded at its center, how does the central sag (δ) scale with beam depth (d)?",
      options: ["δ ∝ d", "δ ∝ 1/d", "δ ∝ 1/d³", "δ ∝ d²"],
      correct: 2,
      hint: "Beam sag formula: δ = (W l³) / (4 b d³ Y).",
      explanation: "Because δ = (W l³) / (4 b d³ Y), sag is inversely proportional to d³. Increasing beam depth d is far more effective than increasing breadth b."
    },
    {
      id: "conn-2",
      category: "Geophysics Application",
      question: "The elastic properties and shear yield strength of rocks (~3 × 10⁸ Pa) limit the maximum height of mountains on Earth to approximately:",
      options: ["5 km", "10 km", "25 km", "50 km"],
      correct: 1,
      hint: "Calculation: h_max ≈ σ_yield / (ρ * g).",
      explanation: "At the mountain base, column pressure must not exceed rock shear strength. h_max ≈ (3×10⁸ Pa) / (3000 kg/m³ × 10 m/s²) ≈ 10 km."
    }
  ],
  exam_edge: [
    {
      id: "exam-1",
      category: "NCERT Numerical Ex 8.1",
      question: "A structural steel rod has a radius of 10 mm and length of 1.0 m. A 100 kN force stretches it along its length. (Y = 2.0 × 10¹¹ Pa). What is the stress?",
      options: [
        "3.18 × 10⁸ N m⁻²",
        "1.59 × 10⁸ N m⁻²",
        "3.18 × 10⁶ N m⁻²",
        "6.36 × 10⁷ N m⁻²"
      ],
      correct: 0,
      hint: "Stress = F / A = F / (π r²).",
      explanation: "Area A = π (0.01)² = 3.14 × 10⁻⁴ m². Stress = 100,000 / (3.14 × 10⁻⁴) = 3.18 × 10⁸ N m⁻²."
    },
    {
      id: "exam-2",
      category: "NCERT Example 8.5",
      question: "The bulk modulus of water is 2.2 × 10⁹ Pa. Find the fractional compression (ΔV/V) at ocean depth where hydraulic pressure is 80.0 MPa.",
      options: ["1.8 %", "3.6 %", "0.36 %", "7.2 %"],
      correct: 1,
      hint: "B = -p / (ΔV/V) => ΔV/V = p / B.",
      explanation: "ΔV/V = (80 × 10⁶ Pa) / (2.2 × 10⁹ Pa) = 0.0363 = 3.6%."
    }
  ]
};

// Main React App Component
function App() {
  const [currentView, setCurrentView] = useState("portal");
  const [activeTab, setActiveTab] = useState("intro");
  const [activeModal, setActiveModal] = useState(null);
  const [user, setUser] = useState({ name: "Hanish Patel H M", isLoggedIn: false });

  // Quiz state
  const [quizTopic, setQuizTopic] = useState("intro");
  const [questions, setQuestions] = useState([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // KaTeX Auto Render Effect
  useEffect(() => {
    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }, [currentView, activeTab, currentQIndex, activeModal]);

  const openPathDetail = (tabKey) => {
    setActiveTab(tabKey);
    setCurrentView("pathDetail");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startQuiz = (topicKey) => {
    setQuizTopic(topicKey);
    let qList = [];
    if (topicKey === "all" || topicKey === "exam_edge") {
      qList = Object.values(QUESTION_BANK).flat();
    } else if (QUESTION_BANK[topicKey]) {
      qList = QUESTION_BANK[topicKey];
    } else {
      qList = QUESTION_BANK.intro;
    }
    setQuestions(qList);
    setCurrentQIndex(0);
    setScore(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setCurrentView("quiz");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOptionSelect = (idx) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    if (idx === questions[currentQIndex].correct) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQ = () => {
    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setCurrentView("results");
    }
  };

  return h("div", { className: "app-root" },
    // Header
    h("header", { className: "app-header" },
      h("div", { className: "header-container" },
        h("div", { className: "brand-title-group", onClick: () => setCurrentView("portal") },
          h("div", { className: "brand-icon" },
            h("svg", { width: 34, height: 34, viewBox: "0 0 34 34", fill: "none" },
              h("rect", { width: 34, height: 34, rx: 10, fill: "url(#brand-grad)" }),
              h("ellipse", { cx: 17, cy: 17, rx: 11, ry: 4.5, transform: "rotate(-30 17 17)", stroke: "white", strokeWidth: 2 }),
              h("ellipse", { cx: 17, cy: 17, rx: 11, ry: 4.5, transform: "rotate(30 17 17)", stroke: "white", strokeWidth: 2 }),
              h("circle", { cx: 17, cy: 17, r: 3.5, fill: "#FBBF24" }),
              h("defs", null,
                h("linearGradient", { id: "brand-grad", x1: 0, y1: 0, x2: 34, y2: 34, gradientUnits: "userSpaceOnUse" },
                  h("stop", { stopColor: "#3B82F6" }),
                  h("stop", { offset: 1, stopColor: "#1D4ED8" })
                )
              )
            )
          ),
          h("h1", { className: "brand-text" }, "Physics Chapters")
        ),
        h("div", { className: "header-actions" },
          h("button", { className: "nav-btn", onClick: () => setActiveModal("notes") }, "📖 NCERT Notes"),
          h("button", { className: "nav-btn", onClick: () => setActiveModal("sim") }, "⚡ Stress-Strain Sim"),
          h("button", { className: "nav-btn", onClick: () => setActiveModal("calc") }, "🧮 Calculators"),
          h("div", { className: "user-profile-pill", onClick: () => setActiveModal("login") },
            h("div", { className: "user-avatar" }, user.name.charAt(0).toUpperCase()),
            h("span", { className: "user-name" }, user.name.split(" ")[0])
          )
        )
      )
    ),

    // Views
    currentView === "portal" && h(PortalView, { onSelectChapter: () => setCurrentView("master") }),
    currentView === "master" && h(ChapterDashboard, { onSelectPath: openPathDetail, onBack: () => setCurrentView("portal") }),
    currentView === "pathDetail" && h(PathDetailView, { 
      activeTab: activeTab, 
      onTabChange: setActiveTab, 
      onBack: () => setCurrentView("master"),
      onStartQuiz: startQuiz
    }),
    currentView === "quiz" && h(QuizWorkspace, {
      questions: questions,
      currentIndex: currentQIndex,
      score: score,
      selectedOption: selectedOption,
      isAnswered: isAnswered,
      onSelectOption: handleOptionSelect,
      onNext: handleNextQ,
      onBack: () => setCurrentView("master")
    }),
    currentView === "results" && h(QuizResultsView, {
      score: score,
      total: questions.length,
      onRetry: () => startQuiz(quizTopic),
      onHome: () => setCurrentView("master")
    }),

    // Modals
    activeModal === "notes" && h(NCERTNotesModal, { onClose: () => setActiveModal(null) }),
    activeModal === "sim" && h(StressStrainSimModal, { onClose: () => setActiveModal(null) }),
    activeModal === "calc" && h(PhysicsCalculatorsModal, { onClose: () => setActiveModal(null) }),
    activeModal === "login" && h(LoginModal, {
      user: user,
      onLogin: (name) => { setUser({ name, isLoggedIn: true }); setActiveModal(null); },
      onClose: () => setActiveModal(null)
    })
  );
}

// --------------------------------------------------------------------------
// 1. Portal View
// --------------------------------------------------------------------------
function PortalView({ onSelectChapter }) {
  return h("section", { className: "portal-view" },
    h("div", { className: "portal-container" },
      h("div", { className: "portal-header" },
        h("p", { className: "portal-subtitle" }, "Select a chapter to start practising and learning.")
      ),
      h("div", { className: "chapters-grid" },
        h("div", { className: "chapter-card card-blue", onClick: onSelectChapter },
          h("div", { className: "card-top" }, h("div", { className: "card-icon-badge" }, "⚙️")),
          h("div", { className: "card-body" },
            h("h2", { className: "card-title" }, "Mechanical Properties of Solids"),
            h("p", { className: "card-desc" }, "Elasticity, stress & strain, Hooke's law, elastic moduli (Young's, Shear, Bulk), beam sag, and elastic potential energy.")
          ),
          h("div", { className: "card-footer" },
            h("span", { className: "q-count" }, "50+ Interactive Elements & Questions"),
            h("button", { className: "btn-start" }, "Start ›")
          )
        ),
        h("div", { className: "chapter-card card-teal", onClick: onSelectChapter },
          h("div", { className: "card-top" }, h("div", { className: "card-icon-badge" }, "📈")),
          h("div", { className: "card-body" },
            h("h2", { className: "card-title" }, "Motion in a Straight Line"),
            h("p", { className: "card-desc" }, "Kinematics: distance, displacement, velocity, acceleration, equations of motion, and motion graphs.")
          ),
          h("div", { className: "card-footer" },
            h("span", { className: "q-count" }, "30 Questions"),
            h("button", { className: "btn-start" }, "Start ›")
          )
        ),
        h("div", { className: "chapter-card card-purple", onClick: onSelectChapter },
          h("div", { className: "card-top" }, h("div", { className: "card-icon-badge" }, "⭕")),
          h("div", { className: "card-body" },
            h("h2", { className: "card-title" }, "Laws of Motion"),
            h("p", { className: "card-desc" }, "Newton's laws, momentum, friction, equilibrium of concurrent forces, and circular motion.")
          ),
          h("div", { className: "card-footer" },
            h("span", { className: "q-count" }, "35 Questions"),
            h("button", { className: "btn-start" }, "Start ›")
          )
        )
      )
    )
  );
}

// --------------------------------------------------------------------------
// 2. Chapter Dashboard View
// --------------------------------------------------------------------------
function ChapterDashboard({ onSelectPath, onBack }) {
  const paths = [
    { key: "intro", label: "START HERE", title: "Introduction", desc: "Explore 5W1H principles, rigid body concepts, and Elasticity vs Plasticity.", emoji: "🌟", color: "stripe-blue" },
    { key: "terminology", label: "THE LANGUAGE", title: "Terminology", desc: "Master Stress, Strain, Longitudinal, Shearing, Hydraulic stress & Poisson's Ratio.", emoji: "📖", color: "stripe-teal" },
    { key: "skills", label: "CORE PRACTICE", title: "Skills & Moduli", desc: "Interactive Young's, Shear, and Bulk moduli matrix with live material data.", emoji: "🎯", color: "stripe-purple" },
    { key: "connectomics", label: "BIG PICTURE", title: "Connectomics", desc: "Engineering applications: crane cables, structural I-beams, mountain height limits.", emoji: "🔗", color: "stripe-amber" },
    { key: "exam_edge", label: "TEST READY", title: "Exam Edge", desc: "Step-by-step solved textbook numericals (Ex 8.1, Ex 8.5) and NEET/JEE prep.", emoji: "🏆", color: "stripe-red" },
    { key: "mindmap", label: "VISUAL FLOW", title: "Mind Map", desc: "Interactive concept flow mapping Stress-Strain curve regions and Hooke's law.", emoji: "🧠", color: "stripe-cyan" },
    { key: "derivations", label: "FORMULA SHEET", title: "Derivations", desc: "Interactive derivation cards for strain energy density and beam central sag.", emoji: "📝", color: "stripe-pink" }
  ];

  return h("section", { className: "chapter-master-view" },
    h("div", { className: "hero-header-banner" },
      h("div", { className: "hero-container" },
        h("button", { className: "btn-grade-pill", onClick: onBack }, "← Grade 11 Physics"),
        h("h1", { className: "hero-main-title" }, "Master ", h("br"), h("span", { className: "hero-gradient-text" }, "Mechanical Properties of Solids")),
        h("p", { className: "hero-description" }, "Unlock the foundations of solid mechanics. Calculate stress, strain, Hooke's law, elastic moduli, and structural beam design with interactive visual modules."),
        h("div", { className: "hero-stats-row" },
          h("div", { className: "hero-stat-card" }, h("div", { className: "hero-stat-num" }, "7"), h("div", { className: "hero-stat-lbl" }, "CORE TOPICS")),
          h("div", { className: "hero-stat-card" }, h("div", { className: "hero-stat-num" }, "50+"), h("div", { className: "hero-stat-lbl" }, "INTERACTIVE ITEMS")),
          h("div", { className: "hero-stat-card" }, h("div", { className: "hero-stat-num" }, "15"), h("div", { className: "hero-stat-lbl" }, "PPT SLIDES")),
          h("div", { className: "hero-stat-card" }, h("div", { className: "hero-stat-num" }, "100%"), h("div", { className: "hero-stat-lbl" }, "NCERT MATCHED"))
        )
      )
    ),
    h("div", { className: "path-selection-container" },
      h("h3", { className: "section-label" }, "CHOOSE YOUR PATH"),
      h("div", { className: "path-stack-list" },
        paths.map(p => 
          h("div", { key: p.key, className: `path-row-card ${p.color}`, onClick: () => onSelectPath(p.key) },
            h("div", { className: "path-row-left" },
              h("div", { className: "path-row-icon" }, h("span", { className: "path-emoji" }, p.emoji)),
              h("div", { className: "path-row-text" },
                h("span", { className: "path-category-tag" }, p.label),
                h("h4", { className: "path-row-title" }, p.title),
                h("p", { className: "path-row-desc" }, p.desc)
              )
            )
          )
        )
      )
    )
  );
}

// --------------------------------------------------------------------------
// 3. Tabbed Path Detail View
// --------------------------------------------------------------------------
function PathDetailView({ activeTab, onTabChange, onBack, onStartQuiz }) {
  const tabs = [
    { key: "intro", label: "🌟 Intro" },
    { key: "terminology", label: "📖 Terminology" },
    { key: "skills", label: "🎯 Skills" },
    { key: "connectomics", label: "🔗 Connectomics" },
    { key: "exam_edge", label: "🚩 Exam Edge" },
    { key: "mindmap", label: "🧠 Mind Map" },
    { key: "derivations", label: "📝 Derivations" }
  ];

  return h("section", { className: "path-detail-view" },
    h("div", { className: "path-nav-subbar" },
      h("div", { className: "path-nav-container" },
        h("button", { className: "path-tab-btn path-tab-back", onClick: onBack }, "← Back to Dashboard"),
        tabs.map(t => 
          h("button", {
            key: t.key,
            className: `path-tab-btn ${activeTab === t.key ? "active" : ""}`,
            onClick: () => onTabChange(t.key)
          }, t.label)
        )
      )
    ),
    h("div", { className: "path-content-body" },
      activeTab === "intro" && h(IntroTabContent, { onStartQuiz: () => onStartQuiz("intro") }),
      activeTab === "terminology" && h(TerminologyTabContent, { onStartQuiz: () => onStartQuiz("terminology") }),
      activeTab === "skills" && h(SkillsTabContent, { onStartQuiz: () => onStartQuiz("skills") }),
      activeTab === "connectomics" && h(ConnectomicsTabContent, { onStartQuiz: () => onStartQuiz("connectomics") }),
      activeTab === "exam_edge" && h(ExamEdgeTabContent, { onStartQuiz: () => onStartQuiz("exam_edge") }),
      activeTab === "mindmap" && h(MindMapTabContent, { onStartQuiz: () => onStartQuiz("mindmap") }),
      activeTab === "derivations" && h(DerivationsTabContent, { onStartQuiz: () => onStartQuiz("derivations") })
    )
  );
}

function IntroTabContent({ onStartQuiz }) {
  const [toggleState, setToggleState] = useState("elastic");

  return h("div", { className: "tab-card-wrapper" },
    h("div", { className: "connect-hero-banner" },
      h("h1", { className: "connect-hero-title" }, "8.1 Introduction to Elasticity"),
      h("p", { className: "connect-hero-sub" }, "Solids are not perfectly rigid. Discover how interatomic forces act as internal springs restoring shape.")
    ),
    h("div", { className: "interactive-demo-box" },
      h("h3", null, "Interactive Concept: Elasticity vs Plasticity Toggle"),
      h("div", { className: "toggle-btn-group" },
        h("button", { className: `toggle-btn ${toggleState === "elastic" ? "active" : ""}`, onClick: () => setToggleState("elastic") }, "Steel Spring (Elastic)"),
        h("button", { className: `toggle-btn ${toggleState === "plastic" ? "active" : ""}`, onClick: () => setToggleState("plastic") }, "Putty / Mud (Plastic)")
      ),
      h("div", { className: "demo-visual-card" },
        toggleState === "elastic" ?
          h("div", { className: "visual-feedback visual-blue" },
            h("h4", null, "✨ Elastic Behavior"),
            h("p", null, "When external force is applied, atoms shift slightly against internal springs. Upon removing force, restoring forces bring the body back to its original shape and size.")
          ) :
          h("div", { className: "visual-feedback visual-gold" },
            h("h4", null, "⚠️ Plastic Behavior"),
            h("p", null, "Substances like putty or mud show no restoring tendency. Applied deforming forces cause permanent displacement with zero restoring force.")
          )
      )
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Test Intro Knowledge →")
  );
}

function TerminologyTabContent({ onStartQuiz }) {
  const [flipped, setFlipped] = useState({});

  const cards = [
    { id: 1, title: "Tensile Stress (σ)", term: "F / A", desc: "Restoring force per unit area under stretching. SI unit: N m⁻² or Pascal (Pa)." },
    { id: 2, title: "Longitudinal Strain (ε)", term: "ΔL / L", desc: "Fractional change in length. Dimensionless quantity with no unit." },
    { id: 3, title: "Shearing Strain (θ)", term: "tan θ ≈ Δx / L", desc: "Relative displacement of plane faces under tangential shearing force." },
    { id: 4, title: "Poisson's Ratio (ν)", term: "(Δd/d) / (ΔL/L)", desc: "Ratio of lateral strain to longitudinal strain. Steel ν ≈ 0.28-0.30." }
  ];

  const toggleFlip = (id) => setFlipped(prev => ({ ...prev, [id]: !prev[id] }));

  return h("div", { className: "tab-card-wrapper" },
    h("h2", { className: "tab-heading" }, "8.2 Terminology Flashcards (Click card to flip)"),
    h("div", { className: "flashcard-grid" },
      cards.map(c => 
        h("div", { key: c.id, className: `flashcard ${flipped[c.id] ? "flipped" : ""}`, onClick: () => toggleFlip(c.id) },
          h("div", { className: "flashcard-front" },
            h("h3", null, c.title),
            h("p", { className: "click-hint" }, "Tap to reveal formula & definition")
          ),
          h("div", { className: "flashcard-back" },
            h("h4", { className: "formula-highlight" }, c.term),
            h("p", null, c.desc)
          )
        )
      )
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Practice Terminology Quiz →")
  );
}

function SkillsTabContent({ onStartQuiz }) {
  const [selectedMat, setSelectedMat] = useState("steel");

  const matData = {
    steel: { name: "Structural Steel", Y: "200 GPa", G: "84 GPa", B: "160 GPa", usage: "High strength, ductile material used in crane cables & beams." },
    copper: { name: "Copper Wire", Y: "120 GPa", G: "42 GPa", B: "140 GPa", usage: "Ductile conductor wire with moderate elasticity." },
    aluminium: { name: "Aluminium Alloy", Y: "70 GPa", G: "25 GPa", B: "72 GPa", usage: "Lightweight structural metal with ν ≈ 0.33." },
    water: { name: "Water (Liquid)", Y: "N/A (Solids only)", G: "N/A", B: "2.2 GPa", usage: "Incompressible liquid phase." }
  };

  const curr = matData[selectedMat];

  return h("div", { className: "tab-card-wrapper" },
    h("h2", { className: "tab-heading" }, "8.5 Elastic Moduli Explorer"),
    h("div", { className: "mat-selector-row" },
      Object.keys(matData).map(key => 
        h("button", { key: key, className: `mat-btn ${selectedMat === key ? "active" : ""}`, onClick: () => setSelectedMat(key) }, matData[key].name)
      )
    ),
    h("div", { className: "mat-details-card" },
      h("h3", null, curr.name + " Elastic Constants"),
      h("div", { className: "moduli-grid" },
        h("div", { className: "mod-box" }, h("span", null, "Young's Modulus (Y):"), h("strong", null, curr.Y)),
        h("div", { className: "mod-box" }, h("span", null, "Shear Modulus (G):"), h("strong", null, curr.G)),
        h("div", { className: "mod-box" }, h("span", null, "Bulk Modulus (B):"), h("strong", null, curr.B))
      ),
      h("p", { className: "mat-usage-note" }, h("strong", null, "Applications: "), curr.usage)
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Start Skills Practice →")
  );
}

function ConnectomicsTabContent({ onStartQuiz }) {
  return h("div", { className: "connectomics-page-container" },
    h("div", { className: "connect-hero-banner" },
      h("h1", { className: "connect-hero-title" }, "Solids & Elasticity ", h("span", { className: "connect-gold-text" }, "Connectomics")),
      h("p", { className: "connect-hero-sub" }, "Discover the hidden threads linking Mechanical Properties of Solids to real-world engineering.")
    ),
    h("div", { className: "real-world-grid" },
      h("div", { className: "rw-card" },
        h("span", { className: "rw-impact-tag impact-red" }, "CRANE ROPES"),
        h("h3", null, "Braided Steel Cables"),
        h("p", null, "Crane ropes support multiton loads. Manufacturing them from braided thin steel wires provides flexibility while keeping tensile stress well below yield strength.")
      ),
      h("div", { className: "rw-card" },
        h("span", { className: "rw-impact-tag impact-gold" }, "BEAM SAG"),
        h("h3", null, "Structural I-Beams"),
        h("p", null, "Central beam sag δ = (W l³) / (4 b d³ Y). Increasing beam depth d reduces sag by 1/d³, making I-sections ultra-stiff while reducing steel weight.")
      ),
      h("div", { className: "rw-card" },
        h("span", { className: "rw-impact-tag impact-purple" }, "GEOPHYSICS"),
        h("h3", null, "Maximum Mountain Heights"),
        h("p", null, "Earth's mountains cannot grow infinitely. When base column gravitational pressure exceeds rock shear yield strength (~3 × 10⁸ Pa), rock flows, limiting mountain heights to ~10 km.")
      )
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Test Connectomics →")
  );
}

function ExamEdgeTabContent({ onStartQuiz }) {
  const [showSolution1, setShowSolution1] = useState(false);

  return h("div", { className: "tab-card-wrapper" },
    h("h2", { className: "tab-heading" }, "8.6 Exam Edge & Solved Textbook Numericals"),
    h("div", { className: "numerical-card" },
      h("h3", null, "NCERT Example 8.1: Steel Rod Stress & Elongation"),
      h("p", { className: "num-problem" }, "A structural steel rod has radius r = 10 mm and length L = 1.0 m. A 100 kN force stretches it along its length. (Y = 2.0 × 10¹¹ Pa). Calculate stress and elongation."),
      h("button", { className: "btn-secondary", onClick: () => setShowSolution1(!showSolution1) },
        showSolution1 ? "Hide Solution" : "Reveal Step-by-Step Solution"
      ),
      showSolution1 && h("div", { className: "step-solution-box" },
        h("p", null, h("strong", null, "Step 1 (Area): "), "A = π r² = 3.14 × (0.01)² = 3.14 × 10⁻⁴ m²"),
        h("p", null, h("strong", null, "Step 2 (Stress): "), "σ = F / A = 100,000 / (3.14 × 10⁻⁴) = 3.18 × 10⁸ Pa"),
        h("p", null, h("strong", null, "Step 3 (Elongation): "), "ΔL = (F L) / (Y A) = 1.59 mm")
      )
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Take Exam Edge Quiz →")
  );
}

function MindMapTabContent({ onStartQuiz }) {
  return h("div", { className: "tab-card-wrapper" },
    h("h2", { className: "tab-heading" }, "Interactive Concept Mind Map"),
    h("div", { className: "mindmap-visual" },
      h("div", { className: "map-node root" }, "Mechanical Properties of Solids"),
      h("div", { className: "map-branches" },
        h("div", { className: "branch-card" }, h("h4", null, "Stress & Strain"), h("p", null, "Tensile, Shearing & Hydraulic")),
        h("div", { className: "branch-card" }, h("h4", null, "Hooke's Law"), h("p", null, "Stress ∝ Strain (Linear Region)")),
        h("div", { className: "branch-card" }, h("h4", null, "Elastic Moduli"), h("p", null, "Young's (Y), Shear (G), Bulk (B)"))
      )
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Test Mind Map →")
  );
}

function DerivationsTabContent({ onStartQuiz }) {
  return h("div", { className: "tab-card-wrapper" },
    h("h2", { className: "tab-heading" }, "Key Derivations"),
    h("div", { className: "derivation-card" },
      h("h3", null, "1. Elastic Potential Energy Density (u)"),
      h("p", null, "Work done in stretching a wire of length L by l under average force F/2:"),
      h("p", { className: "formula-box" }, "W = ½ · F · l"),
      h("p", null, "Dividing by Volume (V = A · L):"),
      h("p", { className: "formula-box" }, "u = W / (A · L) = ½ · stress · strain = ½ · Y · strain²")
    ),
    h("div", { className: "derivation-card" },
      h("h3", null, "2. Central Sag of Beam (δ)"),
      h("p", { className: "formula-box" }, "δ = (W · l³) / (4 · b · d³ · Y)"),
      h("p", null, "Shows sag is inversely proportional to d³. Increasing beam depth d is far more effective than increasing breadth b.")
    ),
    h("button", { className: "btn-primary-lg", onClick: onStartQuiz }, "Test Derivations →")
  );
}

// --------------------------------------------------------------------------
// 4. Quiz Workspace & Results
// --------------------------------------------------------------------------
function QuizWorkspace({ questions, currentIndex, score, selectedOption, isAnswered, onSelectOption, onNext, onBack }) {
  const q = questions[currentIndex];
  if (!q) return null;
  const progressPercent = ((currentIndex + 1) / questions.length) * 100;

  return h("section", { className: "quiz-view" },
    h("div", { className: "quiz-top-bar" },
      h("button", { className: "btn-back", onClick: onBack }, "← Back to Dashboard"),
      h("div", { className: "quiz-title-badge" }, "Mechanical Properties Practice"),
      h("div", { className: "quiz-score-pill" }, "Score: ", h("span", null, score), " / ", questions.length)
    ),
    h("div", { className: "progress-container" },
      h("div", { className: "progress-fill", style: { width: `${progressPercent}%` } })
    ),
    h("div", { className: "question-container" },
      h("div", { className: "question-header" },
        h("span", { className: "q-number" }, `Question ${currentIndex + 1} of ${questions.length}`),
        h("span", { className: "q-tag" }, q.category)
      ),
      h("div", { className: "question-body" },
        h("h2", { className: "question-text" }, q.question),
        h("div", { className: "options-grid" },
          q.options.map((optText, idx) => {
            let cardClass = "option-card";
            if (isAnswered) {
              cardClass += " disabled";
              if (idx === q.correct) cardClass += " correct";
              else if (idx === selectedOption) cardClass += " incorrect";
            }
            return h("div", { key: idx, className: cardClass, onClick: () => onSelectOption(idx) },
              h("div", { className: "option-letter" }, ["A", "B", "C", "D"][idx]),
              h("div", { className: "option-text" }, optText)
            );
          })
        )
      ),
      isAnswered && h("div", { className: "explanation-box" },
        h("div", { className: "exp-header", style: { color: selectedOption === q.correct ? "#10B981" : "#EF4444" } },
          h("span", null, selectedOption === q.correct ? "✓ Correct Answer!" : "✗ Incorrect Answer")
        ),
        h("div", { className: "exp-content" }, q.explanation)
      ),
      h("div", { className: "question-footer" },
        h("button", { className: "btn-hint", onClick: () => alert(`💡 Hint: ${q.hint}`) }, "Show Hint"),
        h("button", { className: "btn-next", disabled: !isAnswered, onClick: onNext }, "Next Question →")
      )
    )
  );
}

function QuizResultsView({ score, total, onRetry, onHome }) {
  const percent = Math.round((score / total) * 100);

  return h("section", { className: "results-view" },
    h("div", { className: "results-card" },
      h("div", { className: "results-badge" }, "🏆 Practice Completed"),
      h("h2", { className: "results-title" }, "Topic Assessment Summary"),
      h("div", { className: "score-circle" },
        h("span", { className: "score-percent" }, `${percent}%`),
        h("span", { className: "score-fraction" }, `${score} / ${total} Correct`)
      ),
      h("div", { className: "results-actions" },
        h("button", { className: "btn-primary", onClick: onRetry }, "Retry Practice"),
        h("button", { className: "btn-secondary", onClick: onHome }, "Back to Chapter Hub")
      )
    )
  );
}

// --------------------------------------------------------------------------
// 5. Stress-Strain Simulator Modal
// --------------------------------------------------------------------------
function StressStrainSimModal({ onClose }) {
  const [material, setMaterial] = useState("steel");
  const [stress, setStress] = useState(150);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let yieldLimit = 250, ultimateLimit = 400;
    if (material === "copper") { yieldLimit = 180; ultimateLimit = 300; }
    else if (material === "glass") { yieldLimit = 100; ultimateLimit = 105; }
    else if (material === "rubber") { yieldLimit = 50; ultimateLimit = 80; }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "#94A3B8";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(50, 250); ctx.lineTo(450, 250);
    ctx.moveTo(50, 250); ctx.lineTo(50, 30);
    ctx.stroke();

    ctx.fillStyle = "#334155";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("Strain (ε) →", 380, 275);
    ctx.fillText("Stress (σ) ↑", 20, 25);

    ctx.strokeStyle = "#2563EB";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(50, 250);
    const elasticX = 50 + (yieldLimit / 400) * 350;
    const elasticY = 250 - (yieldLimit / 400) * 200;
    ctx.lineTo(elasticX, elasticY);

    const ultX = 50 + (ultimateLimit / 400) * 350;
    const ultY = 250 - (ultimateLimit / 400) * 200 - 15;
    ctx.quadraticCurveTo(elasticX + 30, elasticY - 20, ultX, ultY);
    ctx.stroke();

    const currentX = 50 + (stress / 400) * 350;
    const currentY = 250 - (stress / 400) * 200;
    ctx.fillStyle = stress > ultimateLimit ? "#EF4444" : "#10B981";
    ctx.beginPath();
    ctx.arc(currentX, currentY, 7, 0, Math.PI * 2);
    ctx.fill();

  }, [material, stress]);

  const strain = (stress / 200000).toFixed(5);
  const elongation = (strain * 1000).toFixed(2);
  const energy = (0.5 * stress * 1e6 * strain).toFixed(1);

  return h("div", { className: "modal-overlay" },
    h("div", { className: "modal-card modal-large" },
      h("div", { className: "modal-header" },
        h("h2", null, "Interactive Stress-Strain & Wire Elasticity Simulator"),
        h("button", { className: "btn-close-modal", onClick: onClose }, "×")
      ),
      h("div", { className: "modal-body" },
        h("div", { className: "sim-grid" },
          h("div", { className: "sim-canvas-box" },
            h("canvas", { ref: canvasRef, width: 500, height: 300 })
          ),
          h("div", { className: "sim-controls-box" },
            h("div", { className: "sim-field" },
              h("label", null, "Material:"),
              h("select", { className: "sim-select", value: material, onChange: e => setMaterial(e.target.value) },
                h("option", { value: "steel" }, "Structural Steel (Ductile)"),
                h("option", { value: "copper" }, "Copper Wire (Ductile)"),
                h("option", { value: "glass" }, "Glass Rod (Brittle)"),
                h("option", { value: "rubber" }, "Rubber Elastomer")
              )
            ),
            h("div", { className: "sim-field" },
              h("label", null, "Applied Stress: ", h("strong", null, `${stress} MPa`)),
              h("input", { type: "range", min: 0, max: 400, value: stress, onChange: e => setStress(parseFloat(e.target.value)), className: "sim-slider" })
            ),
            h("div", { className: "sim-status-card" },
              h("div", { className: "status-row" }, h("span", null, "Region:"), h("strong", null, stress <= 250 ? "Elastic Region" : stress <= 400 ? "Plastic Region" : "Fractured")),
              h("div", { className: "status-row" }, h("span", null, "Strain (ε):"), h("strong", null, strain)),
              h("div", { className: "status-row" }, h("span", null, "Elongation (ΔL):"), h("strong", null, `${elongation} mm`)),
              h("div", { className: "status-row" }, h("span", null, "Energy Density (u):"), h("strong", null, `${energy} J/m³`))
            )
          )
        )
      )
    )
  );
}

// --------------------------------------------------------------------------
// 6. Physics Calculators Modal
// --------------------------------------------------------------------------
function PhysicsCalculatorsModal({ onClose }) {
  const [f, setF] = useState(100);
  const [l, setL] = useState(2.0);
  const [a, setA] = useState(0.0001);
  const [dl, setDl] = useState(0.001);
  const [youngRes, setYoungRes] = useState("2.00 GPa");

  const calcYoungs = () => {
    if (a === 0 || dl === 0) return;
    const Y = (f * l) / (a * dl);
    setYoungRes(`${(Y / 1e9).toFixed(2)} GPa`);
  };

  return h("div", { className: "modal-overlay" },
    h("div", { className: "modal-card modal-large" },
      h("div", { className: "modal-header" },
        h("h2", null, "Elasticity Calculators"),
        h("button", { className: "btn-close-modal", onClick: onClose }, "×")
      ),
      h("div", { className: "modal-body" },
        h("div", { className: "calc-pane" },
          h("p", { className: "calc-formula-display" }, "Y = (F · L) / (A · ΔL)"),
          h("div", { className: "calc-grid" },
            h("div", { className: "calc-input-group" }, h("label", null, "Force F (N):"), h("input", { type: "number", value: f, onChange: e => setF(parseFloat(e.target.value)) })),
            h("div", { className: "calc-input-group" }, h("label", null, "Length L (m):"), h("input", { type: "number", value: l, onChange: e => setL(parseFloat(e.target.value)) })),
            h("div", { className: "calc-input-group" }, h("label", null, "Area A (m²):"), h("input", { type: "number", value: a, onChange: e => setA(parseFloat(e.target.value)) })),
            h("div", { className: "calc-input-group" }, h("label", null, "ΔL (m):"), h("input", { type: "number", value: dl, onChange: e => setDl(parseFloat(e.target.value)) }))
          ),
          h("button", { className: "btn-primary", onClick: calcYoungs }, "Calculate Young's Modulus"),
          h("div", { className: "calc-result" }, "Result: ", h("strong", null, youngRes))
        )
      )
    )
  );
}

// --------------------------------------------------------------------------
// 7. NCERT Notes Modal
// --------------------------------------------------------------------------
function NCERTNotesModal({ onClose }) {
  return h("div", { className: "modal-overlay" },
    h("div", { className: "modal-card modal-large" },
      h("div", { className: "modal-header" },
        h("h2", null, "NCERT Physics Chapter 8 Notes & Formula Reference"),
        h("button", { className: "btn-close-modal", onClick: onClose }, "×")
      ),
      h("div", { className: "modal-body" },
        h("h3", null, "Core NCERT Formulas"),
        h("ul", null,
          h("li", null, h("strong", null, "Stress (σ): "), "F / A (N m⁻² or Pascal)"),
          h("li", null, h("strong", null, "Longitudinal Strain (ε): "), "ΔL / L"),
          h("li", null, h("strong", null, "Young's Modulus (Y): "), "(F · L) / (A · ΔL)"),
          h("li", null, h("strong", null, "Shear Modulus (G): "), "F / (A · θ)"),
          h("li", null, h("strong", null, "Bulk Modulus (B): "), "-p / (ΔV / V)"),
          h("li", null, h("strong", null, "Beam Sag (δ): "), "(W · l³) / (4 · b · d³ · Y)"),
          h("li", null, h("strong", null, "Strain Energy Density (u): "), "½ · σ · ε = ½ · Y · ε²")
        )
      )
    )
  );
}

// --------------------------------------------------------------------------
// 8. Login Authentication Modal
// --------------------------------------------------------------------------
function LoginModal({ user, onLogin, onClose }) {
  const [nameInput, setNameInput] = useState(user.name);

  return h("div", { className: "modal-overlay" },
    h("div", { className: "modal-card login-modal-card" },
      h("button", { className: "login-close-btn", onClick: onClose }, "×"),
      h("h2", { className: "login-welcome-title" }, "Student Sign In 👋"),
      h("div", { className: "login-form-group" },
        h("label", { className: "login-label" }, "Full Name"),
        h("input", { type: "text", className: "login-input", value: nameInput, onChange: e => setNameInput(e.target.value) })
      ),
      h("button", { className: "btn-login-submit", onClick: () => onLogin(nameInput || "Hanish Patel H M") }, "Sign in")
    )
  );
}

// Render Native React App to DOM
const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(h(App));
}
