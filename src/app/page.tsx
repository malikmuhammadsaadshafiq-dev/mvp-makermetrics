"use client";

import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { Toast } from "@/components/Toast";
import { CardSkeleton } from "@/components/Skeleton";
import { formatCurrency, formatDate } from "@/lib/utils";
import { askAI } from "@/lib/ai";

interface Project {
  id: string;
  name: string;
  founder: string;
  stripeMrr: number;
  githubCommits: number;
  githubReleases: number;
  lastUpdated: string;
  status: "active" | "paused" | "growing";
  correlationScore: number;
  trend: "up" | "down" | "flat";
  description: string;
}

const initialProjects: Project[] = [
  {
    id: "1",
    name: "DesignTools Pro",
    founder: "Sarah Chen",
    stripeMrr: 12400,
    githubCommits: 34,
    githubReleases: 2,
    lastUpdated: "2024-03-15",
    status: "growing",
    correlationScore: 78,
    trend: "up",
    description: "A comprehensive design system management tool that helps teams maintain consistency across their products with automated asset generation.",
  },
  {
    id: "2",
    name: "CodeSync",
    founder: "Marcus Johnson",
    stripeMrr: 8200,
    githubCommits: 56,
    githubReleases: 4,
    lastUpdated: "2024-03-14",
    status: "active",
    correlationScore: 82,
    trend: "up",
    description: "Real-time code collaboration platform enabling developers to pair program remotely with low-latency screen sharing and intelligent conflict resolution.",
  },
  {
    id: "3",
    name: "AnalyticsPro",
    founder: "Emma Williams",
    stripeMrr: 24500,
    githubCommits: 12,
    githubReleases: 1,
    lastUpdated: "2024-03-13",
    status: "active",
    correlationScore: 45,
    trend: "flat",
    description: "Privacy-first analytics dashboard for SaaS companies that provides actionable insights without compromising user data or requiring complex setup.",
  },
  {
    id: "4",
    name: "TaskMaster",
    founder: "David Park",
    stripeMrr: 3800,
    githubCommits: 78,
    githubReleases: 5,
    lastUpdated: "2024-03-12",
    status: "growing",
    correlationScore: 91,
    trend: "up",
    description: "AI-powered task management application that automatically prioritizes your workload based on deadlines, complexity, and your personal productivity patterns.",
  },
  {
    id: "5",
    name: "InvoiceGen",
    founder: "Lisa Anderson",
    stripeMrr: 6150,
    githubCommits: 23,
    githubReleases: 2,
    lastUpdated: "2024-03-11",
    status: "active",
    correlationScore: 62,
    trend: "up",
    description: "Automated invoicing solution for freelancers that integrates with popular payment processors and sends polite payment reminders to clients.",
  },
  {
    id: "6",
    name: "DevMetrics",
    founder: "James Miller",
    stripeMrr: 15300,
    githubCommits: 45,
    githubReleases: 3,
    lastUpdated: "2024-03-10",
    status: "active",
    correlationScore: 74,
    trend: "flat",
    description: "Developer productivity tracking tool that correlates code commits with deployment frequency to help engineering managers identify bottlenecks.",
  },
  {
    id: "7",
    name: "StartupKit",
    founder: "Rachel Green",
    stripeMrr: 9800,
    githubCommits: 67,
    githubReleases: 4,
    lastUpdated: "2024-03-09",
    status: "growing",
    correlationScore: 88,
    trend: "up",
    description: "All-in-one toolkit for early-stage startups including incorporation documents, cap table management, and investor update templates.",
  },
  {
    id: "8",
    name: "BuildFast",
    founder: "Tom Wilson",
    stripeMrr: 4200,
    githubCommits: 89,
    githubReleases: 6,
    lastUpdated: "2024-03-08",
    status: "growing",
    correlationScore: 95,
    trend: "up",
    description: "Rapid prototyping framework that allows developers to ship MVPs in days rather than weeks with pre-built authentication and database scaffolding.",
  },
  {
    id: "9",
    name: "GrowthTracker",
    founder: "Amy Chen",
    stripeMrr: 18900,
    githubCommits: 31,
    githubReleases: 2,
    lastUpdated: "2024-03-07",
    status: "active",
    correlationScore: 58,
    trend: "flat",
    description: "Customer journey analytics platform that tracks user onboarding flows and identifies drop-off points to improve conversion rates.",
  },
  {
    id: "10",
    name: "ShipIt",
    founder: "Kevin Lee",
    stripeMrr: 7600,
    githubCommits: 52,
    githubReleases: 3,
    lastUpdated: "2024-03-06",
    status: "active",
    correlationScore: 71,
    trend: "up",
    description: "Deployment automation tool that simplifies CI/CD pipelines for small teams with one-click rollbacks and automated staging environments.",
  },
  {
    id: "11",
    name: "RevenueDash",
    founder: "Nina Patel",
    stripeMrr: 11200,
    githubCommits: 19,
    githubReleases: 1,
    lastUpdated: "2024-03-05",
    status: "paused",
    correlationScore: 34,
    trend: "down",
    description: "Financial dashboard for subscription businesses that forecasts MRR growth and identifies churn risks using machine learning algorithms.",
  },
  {
    id: "12",
    name: "CommitStats",
    founder: "Alex Turner",
    stripeMrr: 5400,
    githubCommits: 73,
    githubReleases: 5,
    lastUpdated: "2024-03-04",
    status: "growing",
    correlationScore: 86,
    trend: "up",
    description: "GitHub analytics tool that visualizes team contribution patterns and helps maintain code quality standards across large repositories.",
  },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"home" | "dashboard" | "settings">("home");
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "mrr" | "commits">("date");
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState("Indie Hacker");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState("");
  
  // Form states
  const [formData, setFormData] = useState({
    name: "",
    founder: "",
    stripeMrr: "",
    githubCommits: "",
    description: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("makermetrics-projects");
    const savedDark = localStorage.getItem("makermetrics-darkmode");
    const savedName = localStorage.getItem("makermetrics-username");
    
    if (saved) {
      setProjects(JSON.parse(saved));
    } else {
      setProjects(initialProjects);
    }
    
    if (savedDark) {
      setDarkMode(JSON.parse(savedDark));
    }
    
    if (savedName) {
      setUserName(savedName);
    }
    
    // Simulate loading
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem("makermetrics-projects", JSON.stringify(projects));
    }
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("makermetrics-darkmode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("makermetrics-username", userName);
  }, [userName]);

  const filteredProjects = useMemo(() => {
    let filtered = projects.filter(
      (p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.founder.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    return filtered.sort((a, b) => {
      if (sortBy === "date") return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      if (sortBy === "mrr") return b.stripeMrr - a.stripeMrr;
      if (sortBy === "commits") return b.githubCommits - a.githubCommits;
      return 0;
    });
  }, [projects, searchQuery, sortBy]);

  const stats = useMemo(() => {
    const totalMrr = projects.reduce((sum, p) => sum + p.stripeMrr, 0);
    const totalCommits = projects.reduce((sum, p) => sum + p.githubCommits, 0);
    const avgCorrelation = projects.length > 0 ? projects.reduce((sum, p) => sum + p.correlationScore, 0) / projects.length : 0;
    const activeCount = projects.filter((p) => p.status === "active" || p.status === "growing").length;
    return { totalMrr, totalCommits, avgCorrelation, activeCount };
  }, [projects]);

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.length < 2) {
      errors.name = "Project name must be at least 2 characters";
    }
    if (!formData.founder.trim()) {
      errors.founder = "Founder name is required";
    }
    if (!formData.stripeMrr || Number(formData.stripeMrr) <= 0) {
      errors.stripeMrr = "MRR must be greater than 0";
    }
    if (!formData.githubCommits || Number(formData.githubCommits) < 0) {
      errors.githubCommits = "Commits must be 0 or more";
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newProject: Project = {
      id: Date.now().toString(),
      name: formData.name,
      founder: formData.founder,
      stripeMrr: Number(formData.stripeMrr),
      githubCommits: Number(formData.githubCommits),
      githubReleases: Math.floor(Number(formData.githubCommits) / 20),
      lastUpdated: new Date().toISOString().split("T")[0],
      status: "active",
      correlationScore: Math.floor(Math.random() * 40) + 50,
      trend: "up",
      description: formData.description || "A new indie hacker project tracking revenue and development velocity.",
    };

    setProjects([newProject, ...projects]);
    setFormData({ name: "", founder: "", stripeMrr: "", githubCommits: "", description: "" });
    setToast({ message: "Project added successfully!", type: "success" });
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setTimeout(() => {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      setDeletingId(null);
      setToast({ message: "Project deleted", type: "info" });
    }, 300);
  };

  const handleExport = () => {
    const data = JSON.stringify(projects, null, 2);
    navigator.clipboard.writeText(data);
    setToast({ message: "Data copied to clipboard!", type: "success" });
  };

  const handleAnalyze = async () => {
    setAiLoading(true);
    try {
      const prompt = `Analyze these indie hacker projects and provide insights on the correlation between shipping velocity (commits/releases) and revenue growth. Projects: ${JSON.stringify(projects.slice(0, 5))}. Keep it brief and actionable.`;
      const result = await askAI(prompt, "You are an expert indie hacker consultant. Provide concise, actionable insights about shipping velocity and revenue correlation.");
      setAiInsight(result);
    } catch (error) {
      setToast({ message: "AI analysis failed", type: "error" });
    } finally {
      setAiLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream p-4 sm:p-6 lg:p-8">
        <div className="max-w-[1080px] mx-auto space-y-6">
          <div className="h-14 bg-white border-4 border-black shadow-brutal rounded-xl animate-shimmer bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream dark:bg-[#1a1a1a] transition-colors duration-200">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white dark:bg-[#242424] border-b-4 border-black">
        <div className="max-w-[1080px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-coral border-2 border-black rounded-md flex items-center justify-center font-bold text-black">
              M
            </div>
            <span className="font-bold text-lg tracking-tight text-black dark:text-white">MakerMetrics</span>
          </div>
          
          <div className="flex items-center gap-1 sm:gap-2">
            {(["home", "dashboard", "settings"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  activeTab === tab
                    ? "bg-coral/10 text-coral border-2 border-coral"
                    : "text-gray-600 dark:text-gray-400 hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-[1080px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {activeTab === "home" && (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white text-balance">
                  Your Projects
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Track {projects.length} indie projects with unified revenue and velocity metrics
                </p>
              </div>
              <Button onClick={() => document.getElementById("add-form")?.scrollIntoView({ behavior: "smooth" })}>
                Add Project
              </Button>
            </div>

            {/* Search and Sort */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <Input
                  placeholder="Search projects or founders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="h-9 px-3 bg-white dark:bg-[#242424] border-2 border-black rounded-md text-sm font-medium"
              >
                <option value="date">Sort by Date</option>
                <option value="mrr">Sort by MRR</option>
                <option value="commits">Sort by Commits</option>
              </select>
            </div>

            {/* Projects Grid */}
            {filteredProjects.length === 0 ? (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-2xl">
                  📊
                </div>
                <h3 className="text-lg font-bold text-black dark:text-white mb-2">No projects found</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {searchQuery ? "Try adjusting your search terms" : "Add your first project to start tracking metrics"}
                </p>
                {!searchQuery && (
                  <Button onClick={() => document.getElementById("add-form")?.scrollIntoView({ behavior: "smooth" })}>
                    Add Your First Project
                  </Button>
                )}
              </Card>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className={`transition-all duration-300 ${deletingId === project.id ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <Card hover className="h-full flex flex-col">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-bold text-lg text-black dark:text-white leading-tight">{project.name}</h3>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">by {project.founder}</p>
                        </div>
                        <span className={`px-2 py-1 text-xs font-bold border-2 border-black rounded ${
                          project.status === "growing" ? "bg-green-100 text-green-800" :
                          project.status === "paused" ? "bg-yellow-100 text-yellow-800" :
                          "bg-blue-100 text-blue-800"
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2 flex-grow">
                        {project.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <div className="bg-gray-50 dark:bg-gray-800 border-2 border-black p-2 rounded">
                          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">MRR</p>
                          <p className="font-bold text-lg text-black dark:text-white font-variant-numeric">
                            {formatCurrency(project.stripeMrr)}
                          </p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800 border-2 border-black p-2 rounded">
                          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Commits</p>
                          <p className="font-bold text-lg text-black dark:text-white font-variant-numeric">
                            {project.githubCommits}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between pt-3 border-t-2 border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                            Correlation:
                          </span>
                          <span className={`text-xs font-bold ${
                            project.correlationScore > 70 ? "text-green-600" :
                            project.correlationScore > 40 ? "text-yellow-600" : "text-red-600"
                          }`}>
                            {project.correlationScore}%
                          </span>
                        </div>
                        <button
                          onClick={() => handleDelete(project.id)}
                          className="text-xs font-medium text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </Card>
                  </div>
                ))}
              </div>
            )}

            {/* Add Project Form */}
            <Card id="add-form" className="mt-8">
              <h2 className="text-xl font-bold text-black dark:text-white mb-4">Add New Project</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Project Name"
                    placeholder="e.g., SaaS Dashboard"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    error={formErrors.name}
                  />
                  <Input
                    label="Founder Name"
                    placeholder="e.g., Sarah Chen"
                    value={formData.founder}
                    onChange={(e) => setFormData({ ...formData, founder: e.target.value })}
                    error={formErrors.founder}
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Monthly Recurring Revenue ($)"
                    type="number"
                    placeholder="e.g., 5000"
                    value={formData.stripeMrr}
                    onChange={(e) => setFormData({ ...formData, stripeMrr: e.target.value })}
                    error={formErrors.stripeMrr}
                  />
                  <Input
                    label="GitHub Commits (this month)"
                    type="number"
                    placeholder="e.g., 42"
                    value={formData.githubCommits}
                    onChange={(e) => setFormData({ ...formData, githubCommits: e.target.value })}
                    error={formErrors.githubCommits}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-black dark:text-white mb-1">
                    Description
                  </label>
                  <textarea
                    placeholder="Describe what your project does and who it's for..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full h-24 px-3 py-2 bg-transparent border-2 border-black rounded-md text-sm text-black dark:text-white placeholder:text-gray-500 focus:border-coral focus:outline-none focus:ring-2 focus:ring-coral/20 resize-none"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <Button type="submit">Create Project</Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={() => setFormData({ name: "", founder: "", stripeMrr: "", githubCommits: "", description: "" })}
                  >
                    Clear
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
                Dashboard
              </h1>
              <Button onClick={handleAnalyze} disabled={aiLoading}>
                {aiLoading ? "Analyzing..." : "AI Insights"}
              </Button>
            </div>

            {aiInsight && (
              <Card className="bg-coral/10 border-coral">
                <h3 className="font-bold text-black dark:text-white mb-2">AI Analysis</h3>
                <p className="text-sm text-black dark:text-white whitespace-pre-wrap">{aiInsight}</p>
                <button
                  onClick={() => setAiInsight("")}
                  className="mt-3 text-xs font-medium text-black/60 hover:text-black dark:text-white/60 dark:hover:text-white"
                >
                  Dismiss
                </button>
              </Card>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Total MRR</p>
                <p className="text-2xl font-bold text-black dark:text-white font-variant-numeric">
                  {formatCurrency(stats.totalMrr)}
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs text-green-600 font-medium">
                  <span>↑</span>
                  <span>Across all projects</span>
                </div>
              </Card>
              
              <Card>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Avg Correlation</p>
                <p className="text-2xl font-bold text-black dark:text-white font-variant-numeric">
                  {Math.round(stats.avgCorrelation)}%
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <span>Velocity vs Revenue</span>
                </div>
              </Card>
              
              <Card>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Total Commits</p>
                <p className="text-2xl font-bold text-black dark:text-white font-variant-numeric">
                  {stats.totalCommits.toLocaleString()}
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs text-green-600 font-medium">
                  <span>↑</span>
                  <span>This month</span>
                </div>
              </Card>
              
              <Card>
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Active Projects</p>
                <p className="text-2xl font-bold text-black dark:text-white font-variant-numeric">
                  {stats.activeCount}
                </p>
                <div className="mt-2 flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                  <span>Of {projects.length} total</span>
                </div>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <h3 className="font-bold text-lg text-black dark:text-white mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {projects.slice(0, 5).map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${
                        project.trend === "up" ? "bg-green-500" :
                        project.trend === "down" ? "bg-red-500" : "bg-yellow-500"
                      }`} />
                      <div>
                        <p className="font-medium text-sm text-black dark:text-white">{project.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{project.githubCommits} commits • {project.githubReleases} releases</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-black dark:text-white font-variant-numeric">
                      {formatCurrency(project.stripeMrr)}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="space-y-6 animate-fade-in max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white">
              Settings
            </h1>

            <Card>
              <h2 className="text-lg font-bold text-black dark:text-white mb-4">Profile</h2>
              <div className="space-y-4">
                <Input
                  label="Display Name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Alex Chen"
                />
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  This name will appear in reports and exports.
                </p>
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-bold text-black dark:text-white mb-4">Appearance</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm text-black dark:text-white">Dark Mode</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Toggle between light and dark themes</p>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full border-2 border-black transition-colors ${
                    darkMode ? "bg-coral" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white border border-black transition-transform ${
                      darkMode ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            </Card>

            <Card>
              <h2 className="text-lg font-bold text-black dark:text-white mb-4">Data</h2>
              <div className="space-y-3">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Export all your project data as JSON for backup or migration.
                </p>
                <Button onClick={handleExport} variant="secondary">
                  Export Data
                </Button>
              </div>
            </Card>

            <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
              <h2 className="text-lg font-bold text-red-800 dark:text-red-200 mb-2">Danger Zone</h2>
              <p className="text-sm text-red-600 dark:text-red-300 mb-4">
                Clear all local data. This action cannot be undone.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  if (confirm("Are you sure? This will delete all projects.")) {
                    setProjects([]);
                    localStorage.removeItem("makermetrics-projects");
                    setToast({ message: "All data cleared", type: "error" });
                  }
                }}
                className="border-red-500 text-red-600 hover:bg-red-100"
              >
                Clear All Data
              </Button>
            </Card>
          </div>
        )}
      </main>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}