export type Project = {
  id: string; slug: string; title: string; subtitle: string; shortDescription: string;
  heroText: string; purpose: string; coreFeatures: string[]; userRoles?: { role: string; description: string }[];
  systemFlow?: string; coreIdeas?: string[]; futureRoadmap: string[]; tags: string[];
  color: string; textColor: string; url?: string; bgType: string;
};

export const projects: Project[] = [
  {
    id: "01", slug: "locas", title: "LOCAS", subtitle: "Local Economy Super Platform",
    shortDescription: "Local economy super platform for connecting customers, shopkeepers and workers.",
    heroText: "LOCAS is a local economy platform vision for connecting customers, shopkeepers and workers through search, chat, calls, subscriptions, trust, complaints, tokens and UPI-first practical commerce.",
    purpose: "To make local markets smarter, searchable, trusted and more connected.",
    coreFeatures: ["Customer, Shopkeeper and Worker roles", "Local shop discovery", "Worker availability", "Real-time chat and calling", "UPI intent payment flow", "Subscription model", "Trust score", "Complaint system", "Multilingual support", "Video commerce for sellers", "Local product/service search"],
    userRoles: [{ role: "Customer", description: "Find shops, products, services and workers nearby." }, { role: "Shopkeeper", description: "List products, receive customer messages, upload videos, manage UPI payments." }, { role: "Worker", description: "Show availability, receive work requests, communicate with shops/customers." }],
    systemFlow: "User verifies phone → selects role → completes onboarding → discovers local economy → connects → pays directly via UPI or cash → trust updates.",
    futureRoadmap: ["AI local search", "Live inventory", "Shop tokens", "Worker marketplace", "Seller video commerce", "Real-time local availability"],
    tags: ["Local Shops", "Workers", "UPI", "Trust"], color: "from-blue-600/20 to-amber-500/20", textColor: "text-blue-400", url: "https://locas.online", bgType: "LocalMarketBackground"
  },
  {
    id: "02", slug: "xova", title: "Xova", subtitle: "AI Product / Digital Experience",
    shortDescription: "Futuristic AI product direction with premium interfaces and generation zones.",
    heroText: "Xova is a futuristic AI product direction focused on chat, generation zones, image tools, video tools, uploads, task states, history and premium mobile-first interaction.",
    purpose: "To create a modern AI experience where users can chat, generate, upload and manage creative outputs in one premium interface.",
    coreFeatures: ["ChatGPT-like chat interface", "Image generation zone", "Video generation zone", "Image-to-video zone", "Upload support", "Task status indicators", "History panel", "New chat system", "Premium animated input", "Real API-first architecture"],
    systemFlow: "User opens app → selects zone → enters prompt/uploads file → task queues → generation starts → result appears → history saves.",
    futureRoadmap: ["Multi-model switching", "AI assistant memory", "Better generation queue", "Premium creative tools", "Mobile app version"],
    tags: ["AI", "Creative Tools", "Premium UI"], color: "from-purple-600/20 to-white/10", textColor: "text-purple-400", url: "https://www.xova.pro", bgType: "AICoreBackground"
  },
  {
    id: "03", slug: "ovaai", title: "OvaAI", subtitle: "AI Bio / Smart Identity Page",
    shortDescription: "AI-focused digital identity and bio-style web presence.",
    heroText: "OvaAI is an AI-focused digital identity and bio-style web presence connected to the broader vision of building smart creator-first pages, AI tools and modern digital visibility.",
    purpose: "To create a smart identity layer where AI, bio links, creator presence and digital tools can come together.",
    coreFeatures: ["Bio-style identity page", "AI-focused branding", "Smart links", "Creator profile structure", "Modern web presence", "Future AI tool integration"],
    futureRoadmap: ["AI profile assistant", "Smart link analytics", "Creator tools", "Auto-generated pages", "Personal AI identity system"],
    tags: ["AI Bio", "Identity", "Smart Page"], color: "from-cyan-500/20 to-white/10", textColor: "text-cyan-300", url: "https://ovaai.bio", bgType: "AIIdentityBackground"
  },
  {
    id: "04", slug: "maurya", title: "MAURYA", subtitle: "Luxury Commerce Brand",
    shortDescription: "Luxury commerce and brand idea focused on premium products.",
    heroText: "MAURYA is a luxury commerce and brand idea focused on premium products such as perfumes, clothing, food and future global delivery experiences.",
    purpose: "To build an Indian-origin premium commerce identity with global ambition.",
    coreFeatures: ["Luxury product catalog", "Perfumes and fashion direction", "Premium brand storytelling", "Mobile-first shopping", "International delivery thinking", "High-end UI/UX", "Product trust and identity"],
    futureRoadmap: ["Premium eCommerce website", "Mobile app", "Export-focused product line", "Luxury packaging", "International brand presence"],
    tags: ["Luxury", "Commerce", "Brand"], color: "from-yellow-600/20 to-amber-200/10", textColor: "text-yellow-500", bgType: "LuxuryCommerceBackground"
  },
  {
    id: "05", slug: "sutra-tantra", title: "सूत्र तंत्र", subtitle: "Sanskrit-Native Computing Vision",
    shortDescription: "Imagining computing logic through Sanskrit-based patterns.",
    heroText: "सूत्र तंत्र is a Sanskrit-native computing vision where programming language, commands, compiler logic, virtual machine behavior and operating system structure are imagined through Sanskrit-based patterns.",
    purpose: "To explore whether computing can be imagined through Sanskrit-native logic instead of depending only on English-based programming structures.",
    coreFeatures: [], coreIdeas: ["Sanskrit keywords", "Sanskrit commands", "Sanskrit grammar-inspired syntax", "Compiler imagination", "Virtual machine concept", "OS command layer", "Native digital vocabulary", "Cultural computing identity"],
    futureRoadmap: ["Sanskrit keyword list", "Basic interpreter concept", "Syntax rules", "VM model", "Command shell", "Documentation", "Educational demo"],
    tags: ["Sanskrit Tech", "Computing", "Vision"], color: "from-orange-500/20 to-white/10", textColor: "text-orange-400", bgType: "SanskritMandalaBackground"
  },
  {
    id: "06", slug: "brahma", title: "BRAHMA", subtitle: "Universal Creator System",
    shortDescription: "Long-term Sanskrit-based universal creator roadmap.",
    heroText: "BRAHMA is a long-term Sanskrit-based universal creator roadmap that imagines a complete native creation and execution system from language to digital action.",
    purpose: "To imagine a creator engine where language, logic, command and execution become part of one Sanskrit-inspired digital system.",
    coreFeatures: [], coreIdeas: ["Universal creator layer", "Sanskrit-based command logic", "Digital creation flow", "Execution model", "System-level imagination", "Future OS direction"],
    futureRoadmap: ["Concept document", "Command system", "Creator interface", "Execution engine", "Sanskrit computing ecosystem"],
    tags: ["Creator System", "Sanskrit", "Architecture"], color: "from-violet-600/20 to-white/10", textColor: "text-violet-400", bgType: "CreatorCosmosBackground"
  },
  {
    id: "07", slug: "digital-property", title: "Digital Property", subtitle: "Future Internet / Digital Land Concept",
    shortDescription: "Transforming the internet from feeds to ownable digital spaces.",
    heroText: "Digital Property imagines the internet as ownable digital land where people can create spaces, host events, preserve memories, control access and generate value.",
    purpose: "To transform the internet from only posts and feeds into ownable digital spaces where people can live, work, host and build.",
    coreFeatures: ["Digital land ownership", "Private-by-default spaces", "Public visibility option", "Access control", "Events and rooms", "Transfer by consent", "Memory/history layer", "Value index", "Community spaces"],
    futureRoadmap: ["Digital property registry", "Space builder", "Event hosting", "Access passes", "Value system", "Creator economy layer"],
    tags: ["Web3", "Digital Space", "Future"], color: "from-emerald-500/20 to-cyan-500/20", textColor: "text-emerald-400", bgType: "DigitalLandBackground"
  },
  {
    id: "08", slug: "education-earning", title: "Education + Earning System", subtitle: "Student Growth Platform",
    shortDescription: "Student-focused system combining learning, skills, and microtasks.",
    heroText: "A student-focused system combining learning, skill paths, anti-cheat tests, certificates, coins, scholarships, microtasks, XP, streaks and career-building features.",
    purpose: "To help students learn, prove skills, earn rewards and build confidence through structured digital systems.",
    coreFeatures: ["Class-based onboarding", "Skill path selection", "Full-screen anti-cheat tests", "Certificate upload verification", "Coin economy", "Scholarship pool", "Microtask marketplace", "XP system", "Daily streaks", "Leaderboards", "DigiLocker-based KYC idea"],
    futureRoadmap: ["Mobile app", "AI tutor", "Skill marketplace", "Verified certificates", "College leaderboard", "Scholarship automation"],
    tags: ["Education", "Students", "Platform"], color: "from-blue-500/20 to-white/10", textColor: "text-blue-400", bgType: "LearningOrbitBackground"
  },
  {
    id: "09", slug: "whatsapp-fast-form", title: "WhatsApp Fast-Form", subtitle: "Chat-Based App Generator",
    shortDescription: "Generate business pages through guided WhatsApp chat flows.",
    heroText: "A WhatsApp-based system where people can generate business pages or simple apps through guided chat flows, forms and automation.",
    purpose: "To make app/page creation easier for people who only know WhatsApp and do not understand technical tools.",
    coreFeatures: ["WhatsApp-based onboarding", "Guided questions", "Business details collection", "Auto page generation", "Product/service fields", "Contact buttons", "Shareable link", "Future app generator"],
    futureRoadmap: ["AI form builder", "Auto website generator", "Business templates", "Payment link support", "Multilingual flows"],
    tags: ["Automation", "WhatsApp", "Tools"], color: "from-green-500/20 to-white/10", textColor: "text-green-500", bgType: "ChatAutomationBackground"
  },
  {
    id: "10", slug: "local-shop-discovery", title: "Local Shop Discovery", subtitle: "Real-World Google for Shops",
    shortDescription: "Discover real-time products and availability inside nearby shops.",
    heroText: "A future local search infrastructure where people can discover real-time products, services, prices and availability inside nearby shops through AI-powered local data.",
    purpose: "To make local shops searchable like the internet, so customers can know what is available nearby before visiting.",
    coreFeatures: ["Local product search", "Shop availability", "Real-time stock idea", "AI query understanding", "Nearby shop discovery", "Price/service visibility", "Customer-shop connection", "Local business data layer"],
    futureRoadmap: ["Shopkeeper dashboard", "Live inventory updates", "AI local assistant", "Customer request system", "Hyperlocal marketplace"],
    tags: ["Local", "Search", "AI"], color: "from-orange-600/20 to-blue-500/20", textColor: "text-orange-500", bgType: "SearchRadarBackground"
  }
];
