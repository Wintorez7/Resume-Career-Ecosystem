import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  FileText,
  PieChart,
  User,
  Briefcase,
  Award,
  Calendar,
  Download,
  Upload,
  Search,
  Filter,
  ChevronRight,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  BarChart3,
  Target,
  Zap,
  Settings,
  Bell,
  Plus,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  BookOpen,
  Lightbulb,
  ArrowUp,
  ArrowDown,
  MoreHorizontal,
  LogOut,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedResume, setSelectedResume] = useState(null);
  const [notifications, setNotifications] = useState(3);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();


  // Mock data
  const user = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    avatar: "/avatars/user.png",
    plan: "Premium",
    memberSince: "January 2023",
  };

  const stats = [
    {
      icon: TrendingUp,
      label: "Average Match Score",
      value: "78%",
      change: "+5%",
      changeType: "positive",
      color: "hsl(var(--stat-green))",
    },
    {
      icon: FileText,
      label: "Resume Analyses",
      value: "142",
      change: "+12",
      changeType: "positive",
      color: "hsl(var(--stat-purple))",
    },
    {
      icon: Briefcase,
      label: "Job Matches",
      value: "38",
      change: "+8",
      changeType: "positive",
      color: "hsl(var(--stat-blue))",
    },
    {
      icon: Target,
      label: "Applications Sent",
      value: "24",
      change: "+3",
      changeType: "positive",
      color: "hsl(var(--stat-orange))",
    },
  ];

  const resumes = [
    {
      id: 1,
      name: "Software Engineer Resume",
      lastModified: "2 days ago",
      matchScore: 85,
      status: "active",
      analyses: 12,
    },
    {
      id: 2,
      name: "Product Manager Resume",
      lastModified: "1 week ago",
      matchScore: 72,
      status: "active",
      analyses: 8,
    },
    {
      id: 3,
      name: "Data Analyst Resume",
      lastModified: "2 weeks ago",
      matchScore: 68,
      status: "draft",
      analyses: 5,
    },
  ];

  const recentAnalyses = [
    {
      id: 1,
      resumeName: "Software Engineer Resume",
      jobTitle: "Senior Frontend Developer",
      company: "TechCorp",
      matchScore: 92,
      date: "2 hours ago",
      status: "high",
    },
    {
      id: 2,
      resumeName: "Software Engineer Resume",
      jobTitle: "Full Stack Engineer",
      company: "StartupXYZ",
      matchScore: 78,
      date: "1 day ago",
      status: "medium",
    },
    {
      id: 3,
      resumeName: "Product Manager Resume",
      jobTitle: "Product Manager",
      company: "Innovation Labs",
      matchScore: 85,
      date: "3 days ago",
      status: "high",
    },
  ];

  const skillGaps = [
    {
      category: "Technical Skills",
      skills: [
        { name: "React", level: 4, targetLevel: 5 },
        { name: "TypeScript", level: 3, targetLevel: 4 },
        { name: "GraphQL", level: 2, targetLevel: 4 },
      ],
    },
    {
      category: "Soft Skills",
      skills: [
        { name: "Leadership", level: 3, targetLevel: 4 },
        { name: "Communication", level: 4, targetLevel: 5 },
        { name: "Problem Solving", level: 4, targetLevel: 5 },
      ],
    },
  ];

  const recommendations = [
    {
      type: "skill",
      title: "Add GraphQL to your technical skills",
      description: "60% of your target jobs require GraphQL experience",
      priority: "high",
    },
    {
      type: "experience",
      title: "Highlight your leadership experience",
      description: "Emphasize team leadership in your project descriptions",
      priority: "medium",
    },
    {
      type: "format",
      title: "Improve resume formatting",
      description: "Use bullet points to make your experience more scannable",
      priority: "low",
    },
  ];

  const jobMatches = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechCorp",
      location: "San Francisco, CA",
      matchScore: 92,
      posted: "2 days ago",
      salary: "$120k - $160k",
      status: "new",
    },
    {
      id: 2,
      title: "Full Stack Engineer",
      company: "StartupXYZ",
      location: "Remote",
      matchScore: 78,
      posted: "1 week ago",
      salary: "$100k - $140k",
      status: "viewed",
    },
    {
      id: 3,
      title: "React Developer",
      company: "Digital Agency",
      location: "New York, NY",
      matchScore: 85,
      posted: "3 days ago",
      salary: "$110k - $150k",
      status: "applied",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

   // Logout function
  const handleLogout = async () => {
    setIsLoggingOut(true);
    
    try {
      // Simulate logout API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Clear user session/token
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Show success toast
      toast({
        title: "Logged out successfully",
        description: "You have been logged out of your account.",
      });
      
      // Redirect to home page
      navigate('/');
    } catch (error) {
      // Show error toast
      toast({
        title: "Logout failed",
        description: "There was an error logging out. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoggingOut(false);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Skillyst Dashboard
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search jobs, skills..."
                  className="w-64 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-indigo-500"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
              </div>
              
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center text-xs">
                    {notifications}
                  </span>
                )}
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-slate-800 border-slate-700">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator className="bg-slate-700" />
                  <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-slate-700">
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-slate-700">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-slate-700" />
                  <DropdownMenuItem 
                    className="text-red-400 focus:text-red-300 focus:bg-slate-700 cursor-pointer"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                  >
                    {isLoggingOut ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-red-400"></div>
                        Logging out...
                      </>
                    ) : (
                      <>
                        <LogOut className="mr-2 h-4 w-4" />
                        Log out
                      </>
                    )}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-8 bg-slate-800/50 border border-slate-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">
              Overview
            </TabsTrigger>
            <TabsTrigger value="resumes" className="data-[state=active]:bg-slate-700">
              Resumes
            </TabsTrigger>
            <TabsTrigger value="jobs" className="data-[state=active]:bg-slate-700">
              Job Matches
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-slate-700">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="data-[state=active]:bg-slate-700">
              Recommendations
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {stats.map((stat, index) => (
                <motion.div key={stat.label} variants={itemVariants}>
                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <div
                          className="p-2 rounded-lg"
                          style={{ backgroundColor: `${stat.color}20` }}
                        >
                          <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
                        </div>
                        <div className="flex items-center text-sm">
                          {stat.changeType === "positive" ? (
                            <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                          ) : (
                            <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                          )}
                          <span
                            className={
                              stat.changeType === "positive" ? "text-green-500" : "text-red-500"
                            }
                          >
                            {stat.change}
                          </span>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-400 text-sm mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                className="lg:col-span-2"
              >
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Recent Analyses</CardTitle>
                      <Button variant="ghost" size="sm">
                        View All
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentAnalyses.map((analysis) => (
                        <div
                          key={analysis.id}
                          className="flex items-center justify-between p-4 rounded-lg bg-slate-900/50 hover:bg-slate-900/70 transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-2 h-12 rounded-full ${
                                analysis.status === "high"
                                  ? "bg-green-500"
                                  : analysis.status === "medium"
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              }`}
                            />
                            <div>
                              <p className="font-medium">{analysis.jobTitle}</p>
                              <p className="text-sm text-slate-400">
                                {analysis.company} • {analysis.date}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-slate-400">Match Score</p>
                              <p className="text-xl font-bold">{analysis.matchScore}%</p>
                            </div>
                            <ChevronRight className="h-5 w-5 text-slate-400" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                variants={itemVariants}
                initial="hidden"
                animate="visible"
              >
                <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm h-full">
                  <CardHeader>
                    <CardTitle>Top Recommendations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recommendations.slice(0, 3).map((rec, index) => (
                        <div
                          key={index}
                          className="p-3 rounded-lg bg-slate-900/50 border border-slate-700"
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={`p-1.5 rounded ${
                                rec.priority === "high"
                                  ? "bg-red-500/20"
                                  : rec.priority === "medium"
                                  ? "bg-yellow-500/20"
                                  : "bg-blue-500/20"
                              }`}
                            >
                              <Lightbulb
                                className={`h-4 w-4 ${
                                  rec.priority === "high"
                                    ? "text-red-500"
                                    : rec.priority === "medium"
                                    ? "text-yellow-500"
                                    : "text-blue-500"
                                }`}
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{rec.title}</p>
                              <p className="text-xs text-slate-400 mt-1">{rec.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" size="sm" className="w-full mt-4">
                      View All Recommendations
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </TabsContent>

          {/* Resumes Tab */}
          <TabsContent value="resumes" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">My Resumes</h2>
              <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                <Plus className="h-4 w-4 mr-2" />
                Create New Resume
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {resumes.map((resume) => (
                <motion.div
                  key={resume.id}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm h-full">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="p-2 rounded-lg bg-indigo-500/20">
                          <FileText className="h-6 w-6 text-indigo-500" />
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent className="bg-slate-800 border-slate-700">
                            <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-slate-700">
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-slate-700">
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-slate-300 focus:text-white focus:bg-slate-700">
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-slate-700" />
                            <DropdownMenuItem className="text-red-400 focus:text-red-300 focus:bg-slate-700">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="text-lg mb-2">{resume.name}</CardTitle>
                      <CardDescription className="text-slate-400 mb-4">
                        Last modified: {resume.lastModified}
                      </CardDescription>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-400">Match Score</span>
                          <span className="font-bold">{resume.matchScore}%</span>
                        </div>
                        <Progress value={resume.matchScore} className="h-2" />
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-400">Analyses</span>
                          <span>{resume.analyses}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-400">Status</span>
                          <Badge
                            variant={resume.status === "active" ? "default" : "secondary"}
                            className={
                              resume.status === "active"
                                ? "bg-green-500/20 text-green-500 hover:bg-green-500/30"
                                : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                            }
                          >
                            {resume.status}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                        Analyze with Job Description
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Job Matches</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                  <Search className="h-4 w-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {jobMatches.map((job) => (
                <motion.div
                  key={job.id}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold">{job.title}</h3>
                            <Badge
                              variant={
                                job.status === "new"
                                  ? "default"
                                  : job.status === "viewed"
                                  ? "secondary"
                                  : "outline"
                              }
                              className={
                                job.status === "new"
                                  ? "bg-blue-500/20 text-blue-500 hover:bg-blue-500/30"
                                  : job.status === "viewed"
                                  ? "bg-slate-700 text-slate-400 hover:bg-slate-600"
                                  : "border-slate-600 text-slate-400 hover:bg-slate-700"
                              }
                            >
                              {job.status}
                            </Badge>
                          </div>
                          <p className="text-slate-400 mb-2">
                            {job.company} • {job.location}
                          </p>
                          <p className="text-slate-400 mb-4">
                            {job.salary} • Posted {job.posted}
                          </p>
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <span className="text-sm text-slate-400">Match Score:</span>
                              <div className="flex items-center">
                                <span className="text-lg font-bold mr-2">{job.matchScore}%</span>
                                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                    style={{ width: `${job.matchScore}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          <Button size="sm" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                            View Details
                          </Button>
                          <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Apply
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold">Analytics</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Match Score Trend</CardTitle>
                  <CardDescription>Your resume match scores over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-slate-500">
                    <BarChart3 className="h-12 w-12 mr-2" />
                    <span>Chart visualization would go here</span>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Skills Distribution</CardTitle>
                  <CardDescription>Breakdown of your skills by category</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-slate-500">
                    <PieChart className="h-12 w-12 mr-2" />
                    <span>Chart visualization would go here</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Skill Gaps Analysis</CardTitle>
                <CardDescription>Areas where you can improve your resume</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {skillGaps.map((category) => (
                    <div key={category.category}>
                      <h3 className="text-lg font-medium mb-4">{category.category}</h3>
                      <div className="space-y-3">
                        {category.skills.map((skill) => (
                          <div key={skill.name}>
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">{skill.name}</span>
                              <span className="text-sm text-slate-400">
                                {skill.level}/{skill.targetLevel}
                              </span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                  style={{ width: `${(skill.level / 5) * 100}%` }}
                                />
                              </div>
                              <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-slate-600"
                                  style={{ width: `${(skill.targetLevel / 5) * 100}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Recommendations Tab */}
          <TabsContent value="recommendations" className="space-y-6">
            <h2 className="text-2xl font-bold">Recommendations</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((rec, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm h-full">
                    <CardHeader>
                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2 rounded-lg ${
                            rec.priority === "high"
                              ? "bg-red-500/20"
                              : rec.priority === "medium"
                              ? "bg-yellow-500/20"
                              : "bg-blue-500/20"
                          }`}
                        >
                          {rec.type === "skill" ? (
                            <BookOpen
                              className={`h-5 w-5 ${
                                rec.priority === "high"
                                  ? "text-red-500"
                                  : rec.priority === "medium"
                                  ? "text-yellow-500"
                                  : "text-blue-500"
                              }`}
                            />
                          ) : rec.type === "experience" ? (
                            <Briefcase
                              className={`h-5 w-5 ${
                                rec.priority === "high"
                                  ? "text-red-500"
                                  : rec.priority === "medium"
                                  ? "text-yellow-500"
                                  : "text-blue-500"
                              }`}
                            />
                          ) : (
                            <FileText
                              className={`h-5 w-5 ${
                                rec.priority === "high"
                                  ? "text-red-500"
                                  : rec.priority === "medium"
                                  ? "text-yellow-500"
                                  : "text-blue-500"
                              }`}
                            />
                          )}
                        </div>
                        <div className="flex-1">
                          <Badge
                            variant="outline"
                            className={`mb-2 ${
                              rec.priority === "high"
                                ? "border-red-500 text-red-500"
                                : rec.priority === "medium"
                                ? "border-yellow-500 text-yellow-500"
                                : "border-blue-500 text-blue-500"
                            }`}
                          >
                            {rec.priority} priority
                          </Badge>
                          <CardTitle className="text-lg">{rec.title}</CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-400 mb-4">{rec.description}</p>
                      <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-700">
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;