// Mock data for the Research Marketplace Platform

export const categories = [
  { id: 1, name: "Artificial Intelligence", icon: "🤖", count: 1250 },
  { id: 2, name: "Healthcare & Medicine", icon: "🏥", count: 980 },
  { id: 3, name: "Engineering", icon: "⚙️", count: 750 },
  { id: 4, name: "Sustainability", icon: "🌱", count: 620 },
  { id: 5, name: "Business Strategy", icon: "📊", count: 540 },
  { id: 6, name: "Supply Chain", icon: "🚚", count: 430 },
  { id: 7, name: "Biotechnology", icon: "🧬", count: 380 },
  { id: 8, name: "Data Science", icon: "📈", count: 890 },
];

export const testimonials = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    role: "R&D Director, BioTech Corp",
    content: "Found the perfect AI researcher for our drug discovery project. The AI matching was incredibly accurate.",
    rating: 5,
    avatar: "SC"
  },
  {
    id: 2,
    name: "Prof. Michael Rodriguez",
    role: "Stanford University",
    content: "As a researcher, this platform connected me with high-quality projects that match my expertise perfectly.",
    rating: 5,
    avatar: "MR"
  },
  {
    id: 3,
    name: "Lisa Thompson",
    role: "Innovation Manager, TechStart",
    content: "The verification process gives us confidence we're working with real experts. Game-changer for our R&D.",
    rating: 5,
    avatar: "LT"
  }
];

export const mockProjects = [
  {
    id: 1,
    title: "AI-Powered Drug Discovery Algorithm",
    description: "Develop machine learning models for identifying potential drug compounds",
    budget: { min: 15000, max: 25000 },
    deadline: "2024-03-15",
    skills: ["Machine Learning", "Bioinformatics", "Python", "Drug Discovery"],
    client: "BN-4521",
    proposals: 12,
    status: "active"
  },
  {
    id: 2,
    title: "Sustainable Supply Chain Optimization",
    description: "Research and develop optimization strategies for reducing carbon footprint in logistics",
    budget: { min: 8000, max: 15000 },
    deadline: "2024-02-28",
    skills: ["Operations Research", "Sustainability", "Data Analysis"],
    client: "BN-7832",
    proposals: 8,
    status: "active"
  },
  {
    id: 3,
    title: "Quantum Computing Applications in Finance",
    description: "Explore quantum algorithms for portfolio optimization and risk assessment",
    budget: { min: 20000, max: 35000 },
    deadline: "2024-04-10",
    skills: ["Quantum Computing", "Finance", "Algorithm Design"],
    client: "BN-2156",
    proposals: 15,
    status: "active"
  }
];

export const mockResearchers = [
  {
    id: 1,
    name: "RM-8421",
    title: "AI Research Scientist",
    rating: 4.9,
    reviews: 47,
    skills: ["Machine Learning", "Deep Learning", "Computer Vision"],
    verified: true,
    certified: true,
    hourlyRate: 150,
    completedProjects: 23
  },
  {
    id: 2,
    name: "RM-5673",
    title: "Biomedical Engineer",
    rating: 4.8,
    reviews: 32,
    skills: ["Bioengineering", "Medical Devices", "FDA Regulations"],
    verified: true,
    certified: false,
    hourlyRate: 120,
    completedProjects: 18
  },
  {
    id: 3,
    name: "RM-9234",
    title: "Sustainability Consultant",
    rating: 4.7,
    reviews: 28,
    skills: ["Environmental Science", "LCA", "Carbon Footprint"],
    verified: true,
    certified: true,
    hourlyRate: 100,
    completedProjects: 15
  }
];

export const mockMessages = [
  {
    id: 1,
    sender: "BN-4521",
    content: "Hi, I'd like to discuss the project requirements in more detail.",
    timestamp: "2024-01-15T10:30:00Z",
    type: "text"
  },
  {
    id: 2,
    sender: "RM-8421",
    content: "Absolutely! I have extensive experience in drug discovery ML models. When would be a good time for a call?",
    timestamp: "2024-01-15T10:45:00Z",
    type: "text"
  },
  {
    id: 3,
    sender: "BN-4521",
    content: "How about tomorrow at 2 PM EST?",
    timestamp: "2024-01-15T11:00:00Z",
    type: "text"
  }
];

export const mockStats = {
  client: {
    activeProjects: 3,
    proposalsReceived: 47,
    fundsInEscrow: 45000
  },
  researcher: {
    totalBids: 12,
    activeProjects: 2,
    totalEarnings: 125000
  }
};