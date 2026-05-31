import { Code, Smartphone, ShoppingCart, Settings, Megaphone, Bot } from "lucide-react";
import { ServicePage } from "@/components/layout/ServicePage";

export function WebDevelopment() {
  return (
    <ServicePage
      title="Web Development"
      icon={Code}
      description="We build scalable, high-performance web applications tailored to your business needs. From complex enterprise software to engaging consumer portals."
      features={[
        "Custom Web Applications",
        "Frontend & Backend Development",
        "API Integration & Development",
        "Cloud Architecture & Hosting",
        "Progressive Web Apps (PWA)",
      ]}
      whyChooseUs={[
        { title: "Scalable Architecture", desc: "Built to handle millions of users with ease." },
        { title: "Modern Tech Stack", desc: "Using React, Node.js, and modern cloud infrastructure." },
        { title: "Security First", desc: "Enterprise-grade security best practices out of the box." },
      ]}
      process={[
        { step: 1, title: "Discovery", desc: "Understanding your requirements and business goals." },
        { step: 2, title: "Design", desc: "Creating intuitive UI/UX for your target audience." },
        { step: 3, title: "Development", desc: "Agile development with regular milestones." },
        { step: 4, title: "Deployment", desc: "Rigorous testing and seamless launch." },
      ]}
      technologies={["React", "Node.js", "TypeScript", "Next.js", "PostgreSQL", "AWS"]}
    />
  );
}

export function AppDevelopment() {
  return (
    <ServicePage
      title="App Development"
      icon={Smartphone}
      description="Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android."
      features={[
        "iOS & Android Development",
        "Cross-Platform Solutions (Flutter/React Native)",
        "Mobile UI/UX Design",
        "App Store Optimization",
      ]}
      whyChooseUs={[
        { title: "Native Feel", desc: "Smooth animations and native platform integrations." },
        { title: "Single Codebase", desc: "Faster time to market with cross-platform frameworks." },
      ]}
      process={[
        { step: 1, title: "Strategy", desc: "Defining the mobile strategy and target platforms." },
        { step: 2, title: "Prototyping", desc: "Interactive prototypes for early feedback." },
        { step: 3, title: "Build", desc: "Robust development with native APIs." },
        { step: 4, title: "Launch", desc: "App store submission and post-launch support." },
      ]}
      technologies={["Flutter", "React Native", "Swift", "Kotlin", "Firebase"]}
    />
  );
}

export function ECommerce() {
  return (
    <ServicePage
      title="E-Commerce Solutions"
      icon={ShoppingCart}
      description="High-conversion online stores that drive sales and provide seamless shopping experiences for your customers."
      features={[
        "Custom E-Commerce Platforms",
        "Shopify & WooCommerce Integration",
        "Payment Gateway Setup",
        "Inventory Management Systems",
      ]}
      whyChooseUs={[
        { title: "Conversion Optimized", desc: "UI/UX designed specifically to increase sales." },
        { title: "Secure Transactions", desc: "PCI compliant payment integrations." },
      ]}
      process={[
        { step: 1, title: "Planning", desc: "Catalog structure and payment strategy." },
        { step: 2, title: "Design", desc: "Storefront and checkout flow design." },
        { step: 3, title: "Integration", desc: "Connecting payment and inventory systems." },
        { step: 4, title: "Go Live", desc: "Soft launch and conversion monitoring." },
      ]}
      technologies={["Shopify", "WooCommerce", "Stripe", "Razorpay", "Next.js Commerce"]}
    />
  );
}

export function SystemSoftware() {
  return (
    <ServicePage
      title="System Software"
      icon={Settings}
      description="Custom enterprise software to automate operations, manage resources, and streamline your business workflows."
      features={[
        "ERP & CRM Systems",
        "Inventory & Supply Chain Management",
        "Custom Dashboard Development",
        "Legacy System Modernization",
      ]}
      whyChooseUs={[
        { title: "Business Aligned", desc: "Software built exactly for your specific workflows." },
        { title: "High Efficiency", desc: "Automate manual tasks to save time and resources." },
      ]}
      process={[
        { step: 1, title: "Analysis", desc: "Deep dive into current operations." },
        { step: 2, title: "Architecture", desc: "Designing database and system architecture." },
        { step: 3, title: "Development", desc: "Iterative builds with constant feedback." },
        { step: 4, title: "Training", desc: "Staff training and system handover." },
      ]}
      technologies={["Python", "Java", "PostgreSQL", "Docker", "Kubernetes"]}
    />
  );
}

export function SEODigitalMarketing() {
  return (
    <ServicePage
      title="SEO & Digital Marketing"
      icon={Megaphone}
      description="Data-driven marketing strategies to increase your visibility, drive traffic, and generate qualified leads."
      features={[
        "Search Engine Optimization (SEO)",
        "Social Media Management",
        "Pay-Per-Click (PPC) Campaigns",
        "Content Marketing Strategy",
      ]}
      whyChooseUs={[
        { title: "Data Driven", desc: "Decisions based on analytics, not guesswork." },
        { title: "ROI Focused", desc: "Maximizing return on every marketing dollar spent." },
      ]}
      process={[
        { step: 1, title: "Audit", desc: "Analyzing current presence and competitors." },
        { step: 2, title: "Strategy", desc: "Developing a comprehensive marketing plan." },
        { step: 3, title: "Execution", desc: "Running campaigns and optimizing content." },
        { step: 4, title: "Reporting", desc: "Monthly analytics and performance reviews." },
      ]}
      technologies={["Google Analytics", "SEMrush", "Meta Ads", "Google Ads"]}
    />
  );
}

export function AIChatbotDevelopment() {
  return (
    <ServicePage
      title="AI Chatbot Development"
      icon={Bot}
      description="Intelligent conversational agents that automate customer support and enhance user engagement 24/7."
      features={[
        "Custom AI Chatbots",
        "LLM Integration (OpenAI/Anthropic)",
        "Customer Support Automation",
        "WhatsApp & Social Media Bots",
      ]}
      whyChooseUs={[
        { title: "Context Aware", desc: "Bots that understand your business data." },
        { title: "Seamless Handoff", desc: "Smooth transition to human agents when needed." },
      ]}
      process={[
        { step: 1, title: "Use Case", desc: "Identifying the automation opportunities." },
        { step: 2, title: "Training", desc: "Preparing the AI with your knowledge base." },
        { step: 3, title: "Integration", desc: "Connecting the bot to your platforms." },
        { step: 4, title: "Optimization", desc: "Refining responses based on user interactions." },
      ]}
      technologies={["OpenAI API", "LangChain", "Pinecone", "Dialogflow"]}
    />
  );
}
