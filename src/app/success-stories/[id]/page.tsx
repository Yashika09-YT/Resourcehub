import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, DollarSign, Clock, CheckCircle } from "lucide-react";

const successStories = [
  { id: 1, title: "AI-Powered Drug Discovery Platform Development", price: "$15,000", duration: "3 Months", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop", client: "BioTech Innovations Inc.", industry: "Pharmaceutical", challenge: "The client needed to accelerate their drug discovery process by implementing machine learning algorithms to predict drug-target interactions and optimize lead compounds.", solution: "Our AI/ML expert developed a comprehensive platform using deep learning models for molecular property prediction, virtual screening, and lead optimization. The solution integrated with existing laboratory information management systems.", results: ["Reduced drug screening time by 60%", "Identified 15 promising lead compounds", "Decreased R&D costs by $2M annually", "Improved prediction accuracy to 87%"], technologies: ["Python", "TensorFlow", "PyTorch", "RDKit", "Molecular Dynamics"] },
  { id: 2, title: "Clinical Trial Protocol Design for Phase II Study", price: "$8,500", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=500&fit=crop", client: "MedResearch Foundation", industry: "Clinical Research", challenge: "Design a comprehensive Phase II clinical trial protocol for a novel oncology therapeutic, ensuring regulatory compliance and scientific rigor.", solution: "Our clinical development expert created a detailed protocol including study design, patient selection criteria, endpoints, statistical analysis plan, and safety monitoring procedures.", results: ["Protocol approved by FDA on first submission", "Successfully enrolled 120 patients", "Met all primary and secondary endpoints", "Published results in top-tier journal"], technologies: ["Clinical Trial Design", "Biostatistics", "GCP", "FDA Regulations"] },
  { id: 3, title: "Regulatory Submission for Medical Device FDA Approval", price: "$12,000", duration: "2 Months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop", client: "CardioTech Medical", industry: "Medical Devices", challenge: "Prepare and submit a 510(k) premarket notification for a novel cardiovascular monitoring device to obtain FDA clearance.", solution: "Our regulatory affairs specialist prepared comprehensive documentation including device description, substantial equivalence comparison, performance testing, and risk analysis.", results: ["FDA clearance obtained in 4 months", "Zero additional information requests", "Device launched successfully in US market", "Generated $5M in first-year sales"], technologies: ["510(k) Submission", "ISO 13485", "Risk Management", "Clinical Evaluation"] },
  { id: 4, title: "Bioprocess Optimization for Monoclonal Antibody Production", price: "$18,500", duration: "4 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=500&fit=crop", client: "BioPharma Solutions", industry: "Biotechnology", challenge: "Optimize upstream and downstream bioprocessing to increase monoclonal antibody yield and reduce production costs.", solution: "Our bioprocess engineer implemented Design of Experiments (DoE) approach to optimize cell culture conditions, feeding strategies, and purification protocols.", results: ["Increased antibody titer by 3.5-fold", "Reduced production costs by 40%", "Improved product quality and consistency", "Shortened production cycle by 2 weeks"], technologies: ["Cell Culture", "Chromatography", "DoE", "Process Analytical Technology"] },
  { id: 5, title: "Machine Learning Model for Patient Risk Prediction", price: "$10,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop", client: "HealthCare Analytics Corp", industry: "Healthcare IT", challenge: "Develop a predictive model to identify patients at high risk for hospital readmission within 30 days of discharge.", solution: "Our data scientist built ensemble machine learning models using electronic health records, incorporating clinical, demographic, and social determinants of health.", results: ["Achieved 85% prediction accuracy", "Reduced readmission rates by 22%", "Saved $1.2M in healthcare costs", "Deployed across 5 hospital systems"], technologies: ["Python", "Scikit-learn", "XGBoost", "Feature Engineering", "Model Validation"] },
  { id: 6, title: "Cosmetic Product Formulation and Stability Testing", price: "$7,500", duration: "5 Weeks", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=500&fit=crop", client: "Natural Beauty Co.", industry: "Cosmetics", challenge: "Formulate a natural anti-aging serum and conduct stability testing to ensure 24-month shelf life.", solution: "Our cosmetic chemist developed multiple formulations using botanical extracts and conducted accelerated stability studies under various conditions.", results: ["Launched successful product line", "Achieved 24-month stability", "Received positive consumer feedback (4.7/5)", "Generated $500K in first quarter"], technologies: ["Formulation Chemistry", "Stability Testing", "Preservative Systems", "Sensory Evaluation"] },
  { id: 7, title: "Educational Curriculum Development for Online Learning", price: "$6,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=500&fit=crop", client: "EduTech Academy", industry: "Education", challenge: "Design and develop a comprehensive online curriculum for data science certification program.", solution: "Our instructional designer created modular curriculum with video lectures, interactive exercises, assessments, and capstone projects aligned with industry needs.", results: ["Enrolled 500+ students in first cohort", "92% course completion rate", "85% job placement rate", "4.8/5 student satisfaction score"], technologies: ["Instructional Design", "Learning Management Systems", "Assessment Design", "Video Production"] },
  { id: 8, title: "Statistical Analysis for Clinical Research Publication", price: "$4,500", duration: "3 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop", client: "University Medical Center", industry: "Academic Research", challenge: "Perform comprehensive statistical analysis for multi-center clinical study and prepare manuscript for journal submission.", solution: "Our biostatistician conducted appropriate statistical tests, created publication-quality figures, and wrote the statistical methods and results sections.", results: ["Paper accepted in high-impact journal (IF: 12.5)", "Findings presented at international conference", "Received media coverage", "Cited 50+ times in first year"], technologies: ["R", "SPSS", "Survival Analysis", "Mixed Models", "Data Visualization"] },
  { id: 9, title: "Protein Purification Process Development", price: "$9,000", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop", client: "Enzyme Therapeutics", industry: "Biotechnology", challenge: "Develop scalable purification process for recombinant therapeutic enzyme with high purity and yield.", solution: "Our protein scientist designed multi-step chromatography process with optimized buffer systems and developed analytical methods for quality control.", results: ["Achieved >98% purity", "70% overall yield", "Successfully scaled to 100L", "Met all regulatory specifications"], technologies: ["Chromatography", "Protein Characterization", "Process Scale-up", "Quality Control"] },
  { id: 10, title: "Regulatory Writing for IND Submission", price: "$11,000", duration: "2 Months", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop", client: "Pharma Innovations Ltd", industry: "Pharmaceutical", challenge: "Prepare comprehensive IND application for novel small molecule therapeutic targeting rare disease.", solution: "Our regulatory writer compiled all nonclinical and CMC data, wrote clinical protocol, and prepared investigator's brochure in eCTD format.", results: ["IND approved by FDA", "Clinical trial initiated on schedule", "Zero clinical holds", "Received orphan drug designation"], technologies: ["Regulatory Writing", "eCTD", "ICH Guidelines", "Clinical Documentation"] },
  { id: 11, title: "Data Science Consulting for Healthcare Analytics", price: "$13,500", duration: "10 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop", client: "Regional Health Network", industry: "Healthcare", challenge: "Analyze large healthcare datasets to identify cost drivers and opportunities for quality improvement.", solution: "Our data scientist performed exploratory data analysis, built predictive models, and created interactive dashboards for stakeholders.", results: ["Identified $3M in cost savings", "Improved patient outcomes by 15%", "Reduced average length of stay", "Implemented across 12 facilities"], technologies: ["Python", "SQL", "Tableau", "Predictive Analytics", "Healthcare Data Standards"] },
  { id: 12, title: "Quality Management System Implementation ISO 13485", price: "$16,000", duration: "3 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=500&fit=crop", client: "MedDevice Startup", industry: "Medical Devices", challenge: "Establish ISO 13485 compliant quality management system for medical device manufacturer.", solution: "Our quality systems expert developed all required procedures, forms, and training materials, and conducted internal audits.", results: ["Achieved ISO 13485 certification", "Passed FDA inspection with zero 483s", "Established robust quality culture", "Enabled international market access"], technologies: ["ISO 13485", "Quality Management", "Document Control", "CAPA", "Internal Audits"] },
  { id: 13, title: "Scientific Manuscript Editing and Journal Submission", price: "$2,500", duration: "2 Weeks", image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=500&fit=crop", client: "Research Institute", industry: "Academic Publishing", challenge: "Edit scientific manuscript for clarity, grammar, and journal formatting requirements.", solution: "Our scientific editor performed comprehensive editing, reformatted according to journal guidelines, and provided submission support.", results: ["Manuscript accepted after minor revisions", "Published in target journal", "Improved citation metrics", "Enhanced research visibility"], technologies: ["Scientific Writing", "Journal Guidelines", "Reference Management", "Peer Review Process"] },
  { id: 14, title: "Bioinformatics Analysis for Genomic Data", price: "$8,000", duration: "1 Month", image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&h=500&fit=crop", client: "Genomics Research Lab", industry: "Life Sciences", challenge: "Analyze whole genome sequencing data to identify disease-associated genetic variants.", solution: "Our bioinformatician performed quality control, variant calling, annotation, and pathway analysis using state-of-the-art tools.", results: ["Identified 12 candidate variants", "Validated 3 novel disease genes", "Published findings in Nature Genetics", "Secured $2M follow-up funding"], technologies: ["NGS Analysis", "Variant Calling", "Pathway Analysis", "R/Bioconductor", "GWAS"] },
  { id: 15, title: "Product Development Strategy for Biotech Startup", price: "$14,000", duration: "8 Weeks", image: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&h=500&fit=crop", client: "BioStart Ventures", industry: "Biotechnology", challenge: "Develop comprehensive product development and commercialization strategy for novel diagnostic platform.", solution: "Our consultant conducted market analysis, competitive landscape assessment, regulatory pathway planning, and financial modeling.", results: ["Secured $5M Series A funding", "Established strategic partnerships", "Defined clear regulatory pathway", "Projected $50M revenue by year 5"], technologies: ["Market Analysis", "Business Strategy", "Financial Modeling", "Regulatory Strategy"] },
  { id: 16, title: "Clinical Evaluation Report for CE Marking", price: "$9,500", duration: "6 Weeks", image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop", client: "European MedTech", industry: "Medical Devices", challenge: "Prepare clinical evaluation report for CE marking under MDR for Class IIb medical device.", solution: "Our regulatory expert conducted literature review, clinical data analysis, and prepared comprehensive CER meeting MDR requirements.", results: ["CE mark obtained", "Launched in EU market", "Notified body approval on first review", "Expanded to 15 European countries"], technologies: ["MDR", "Clinical Evaluation", "Literature Review", "Risk-Benefit Analysis"] },
  { id: 17, title: "Natural Language Processing for Medical Records", price: "$12,500", duration: "10 Weeks", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop", client: "HealthTech Solutions", industry: "Healthcare IT", challenge: "Develop NLP system to extract structured information from unstructured clinical notes.", solution: "Our NLP specialist built custom models using transformer architectures to identify medical entities, relationships, and clinical concepts.", results: ["Processed 1M+ clinical notes", "Achieved 92% extraction accuracy", "Reduced manual coding time by 80%", "Improved billing accuracy"], technologies: ["NLP", "BERT", "Medical Ontologies", "Named Entity Recognition", "Python"] },
  { id: 18, title: "Formulation Development for Sustained Release Tablet", price: "$10,500", duration: "2 Months", image: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=500&fit=crop", client: "Generic Pharma Co.", industry: "Pharmaceutical", challenge: "Develop bioequivalent sustained release formulation for generic drug product.", solution: "Our formulation scientist designed matrix-based sustained release system, optimized excipients, and conducted dissolution studies.", results: ["Achieved bioequivalence", "Filed ANDA successfully", "FDA approval in 10 months", "Launched product generating $10M annually"], technologies: ["Formulation Development", "Dissolution Testing", "Bioequivalence", "Stability Studies"] },
];

export default async function SuccessStoryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const story = successStories.find((s) => s.id === parseInt(id));

  if (!story) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative w-full h-96 bg-gray-200">
        <Image
          src={story.image}
          alt={story.title}
          fill
          className="object-cover"
          unoptimized
        />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">{story.title}</h1>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-gray-500">Project Value</p>
                <p className="font-semibold text-gray-900">{story.price}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm text-gray-500">Duration</p>
                <p className="font-semibold text-gray-900">{story.duration}</p>
              </div>
            </div>
            <div>
              <p className="text-sm text-gray-500">Client</p>
              <p className="font-semibold text-gray-900">{story.client}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Industry</p>
              <p className="font-semibold text-gray-900">{story.industry}</p>
            </div>
          </div>

          {/* Challenge */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <p className="text-gray-700 leading-relaxed">{story.challenge}</p>
          </div>

          {/* Solution */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h2>
            <p className="text-gray-700 leading-relaxed">{story.solution}</p>
          </div>

          {/* Results */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Results Achieved</h2>
            <ul className="space-y-3">
              {story.results.map((result, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{result}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Technologies & Expertise</h2>
            <div className="flex flex-wrap gap-2">
              {story.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-indigo-50 rounded-lg p-6 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to start your success story?</h3>
            <p className="text-gray-600 mb-4">Connect with our experts to bring your project to life</p>
            <Link
              href="/find-expert"
              className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium"
            >
              Find an Expert
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
