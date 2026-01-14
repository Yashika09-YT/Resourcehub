import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Star, MapPin, DollarSign, Briefcase, ArrowLeft } from "lucide-react";

const allExperts = [
  { id: 1, name: "Dr. Sarah Chen", role: "Bioprocess Engineer", industry: "Biotech", rating: 4.9, country: "USA", rate: "$150/hr", experience: "15+ years in upstream bioprocessing and cell line development", image: "https://i.pravatar.cc/400?img=45", bio: "Dr. Sarah Chen is a highly experienced bioprocess engineer with over 15 years of expertise in upstream bioprocessing, cell line development, and bioreactor optimization. She has worked with leading biotech companies to scale up production processes for therapeutic proteins and monoclonal antibodies.", expertise: ["Bioprocess Development", "Cell Line Development", "Bioreactor Optimization", "Upstream Processing"] },
  { id: 2, name: "Dr. Michael Roberts", role: "Protein Scientist", industry: "Biotech", rating: 5.0, country: "UK", rate: "$180/hr", experience: "Expert in protein purification and characterization", image: "https://i.pravatar.cc/400?img=12", bio: "Dr. Michael Roberts specializes in protein purification, characterization, and structural analysis. With a PhD in Biochemistry and extensive industry experience, he has developed novel purification strategies for complex protein therapeutics.", expertise: ["Protein Purification", "Protein Characterization", "Structural Analysis", "Chromatography"] },
  { id: 3, name: "Dr. Lisa Wang", role: "Regulatory Affairs Specialist", industry: "Biotech", rating: 4.8, country: "Canada", rate: "$140/hr", experience: "Regulatory submissions for biologics and biosimilars", image: "https://i.pravatar.cc/400?img=47", bio: "Dr. Lisa Wang is a regulatory affairs expert with deep knowledge of biologics and biosimilars regulatory pathways. She has successfully led multiple IND and BLA submissions to FDA and Health Canada.", expertise: ["Regulatory Strategy", "IND Submissions", "BLA Submissions", "Biosimilars"] },
  { id: 4, name: "Dr. James Anderson", role: "Medical Device Consultant", industry: "Medical Devices", rating: 4.9, country: "USA", rate: "$160/hr", experience: "FDA 510(k) and PMA submissions specialist", image: "https://i.pravatar.cc/400?img=13", bio: "Dr. James Anderson has over 20 years of experience in medical device regulatory affairs, specializing in FDA 510(k) and PMA submissions. He has successfully guided numerous medical device companies through the regulatory approval process.", expertise: ["510(k) Submissions", "PMA Submissions", "FDA Regulations", "Quality Systems"] },
  { id: 5, name: "Dr. Emily Martinez", role: "Clinical Research Associate", industry: "Medical Devices", rating: 5.0, country: "Spain", rate: "$130/hr", experience: "Clinical trial design and execution for medical devices", image: "https://i.pravatar.cc/400?img=48", bio: "Dr. Emily Martinez is a clinical research professional with extensive experience in designing and executing clinical trials for medical devices. She has managed multi-center international trials and specializes in cardiovascular and orthopedic devices.", expertise: ["Clinical Trial Design", "GCP Compliance", "Study Management", "Data Analysis"] },
  { id: 6, name: "Dr. Robert Kim", role: "Quality Systems Expert", industry: "Medical Devices", rating: 4.7, country: "South Korea", rate: "$145/hr", experience: "ISO 13485 and quality management systems", image: "https://i.pravatar.cc/400?img=33", bio: "Dr. Robert Kim is a quality systems expert specializing in ISO 13485 implementation and maintenance. He has helped numerous medical device manufacturers establish robust quality management systems and achieve regulatory compliance.", expertise: ["ISO 13485", "Quality Management", "CAPA Systems", "Internal Audits"] },
  { id: 7, name: "Dr. Jennifer Thompson", role: "Clinical Development Lead", industry: "Pharma", rating: 5.0, country: "USA", rate: "$175/hr", experience: "Phase I-IV clinical trial design and regulatory strategy", image: "https://i.pravatar.cc/400?img=43", bio: "Dr. Jennifer Thompson is a clinical development expert with comprehensive experience across all phases of clinical trials. She has led development programs for small molecules and biologics, with a focus on oncology and immunology.", expertise: ["Clinical Trial Design", "Regulatory Strategy", "Protocol Development", "Oncology Trials"] },
  { id: 8, name: "Dr. David Brown", role: "Formulation Scientist", industry: "Pharma", rating: 4.9, country: "Germany", rate: "$155/hr", experience: "Small molecule and biologics formulation development", image: "https://i.pravatar.cc/400?img=14", bio: "Dr. David Brown is a formulation scientist with expertise in both small molecule and biologics formulation development. He has developed multiple commercial formulations and specializes in stability enhancement and delivery optimization.", expertise: ["Formulation Development", "Stability Studies", "Drug Delivery", "Preformulation"] },
  { id: 9, name: "Dr. Maria Garcia", role: "Regulatory Writer", industry: "Pharma", rating: 4.8, country: "USA", rate: "$120/hr", experience: "IND, NDA, and BLA regulatory submissions", image: "https://i.pravatar.cc/400?img=32", bio: "Dr. Maria Garcia is a regulatory medical writer with extensive experience in preparing IND, NDA, and BLA submissions. She has authored numerous regulatory documents and has a deep understanding of FDA and EMA requirements.", expertise: ["Regulatory Writing", "IND Submissions", "NDA/BLA Preparation", "CMC Documentation"] },
  { id: 10, name: "Dr. Patricia Wilson", role: "Instructional Designer", industry: "Education", rating: 4.9, country: "USA", rate: "$110/hr", experience: "Curriculum development for higher education", image: "https://i.pravatar.cc/400?img=49", bio: "Dr. Patricia Wilson is an instructional designer specializing in curriculum development for higher education. She has designed courses for both online and traditional classroom settings, with a focus on active learning and student engagement.", expertise: ["Curriculum Design", "Online Learning", "Assessment Design", "Learning Outcomes"] },
  { id: 11, name: "Dr. Thomas Lee", role: "Education Technology Specialist", industry: "Education", rating: 5.0, country: "Singapore", rate: "$125/hr", experience: "Learning management systems and digital pedagogy", image: "https://i.pravatar.cc/400?img=59", bio: "Dr. Thomas Lee is an education technology specialist with expertise in learning management systems and digital pedagogy. He has implemented LMS solutions for universities and corporate training programs worldwide.", expertise: ["LMS Implementation", "Digital Pedagogy", "EdTech Integration", "E-Learning"] },
  { id: 12, name: "Dr. Rachel Green", role: "Assessment Expert", industry: "Education", rating: 4.8, country: "Australia", rate: "$115/hr", experience: "Educational assessment and accreditation", image: "https://i.pravatar.cc/400?img=44", bio: "Dr. Rachel Green specializes in educational assessment and accreditation. She has worked with universities and professional organizations to develop assessment frameworks and prepare for accreditation reviews.", expertise: ["Assessment Design", "Accreditation", "Program Evaluation", "Learning Analytics"] },
  { id: 13, name: "Dr. Steven Clark", role: "Scientific Editor", industry: "Publishers", rating: 5.0, country: "UK", rate: "$100/hr", experience: "Manuscript editing for top-tier journals", image: "https://i.pravatar.cc/400?img=52", bio: "Dr. Steven Clark is a scientific editor with extensive experience editing manuscripts for top-tier journals. He has edited thousands of papers across multiple disciplines and provides comprehensive editing services.", expertise: ["Manuscript Editing", "Scientific Writing", "Journal Submission", "Peer Review"] },
  { id: 14, name: "Dr. Amanda White", role: "Peer Review Manager", industry: "Publishers", rating: 4.9, country: "USA", rate: "$95/hr", experience: "Managing peer review processes for academic publishers", image: "https://i.pravatar.cc/400?img=41", bio: "Dr. Amanda White manages peer review processes for academic publishers. She has streamlined review workflows and implemented quality control measures to ensure rigorous and timely peer review.", expertise: ["Peer Review Management", "Editorial Workflow", "Reviewer Selection", "Quality Control"] },
  { id: 15, name: "Dr. Christopher Hall", role: "Content Strategist", industry: "Publishers", rating: 4.7, country: "Canada", rate: "$105/hr", experience: "Digital publishing and content strategy", image: "https://i.pravatar.cc/400?img=56", bio: "Dr. Christopher Hall is a content strategist specializing in digital publishing. He has developed content strategies for academic publishers transitioning to digital platforms and open access models.", expertise: ["Content Strategy", "Digital Publishing", "Open Access", "Publishing Analytics"] },
  { id: 16, name: "Dr. Nicole Adams", role: "Cosmetic Chemist", industry: "Cosmetics", rating: 4.9, country: "France", rate: "$135/hr", experience: "Skincare and color cosmetics formulation", image: "https://i.pravatar.cc/400?img=29", bio: "Dr. Nicole Adams is a cosmetic chemist with expertise in skincare and color cosmetics formulation. She has developed award-winning products for major beauty brands and specializes in natural and sustainable formulations.", expertise: ["Skincare Formulation", "Color Cosmetics", "Natural Ingredients", "Product Development"] },
  { id: 17, name: "Dr. Daniel Turner", role: "Regulatory Affairs Specialist", industry: "Cosmetics", rating: 5.0, country: "USA", rate: "$140/hr", experience: "FDA and EU cosmetics regulatory compliance", image: "https://i.pravatar.cc/400?img=68", bio: "Dr. Daniel Turner is a regulatory affairs specialist for cosmetics with deep knowledge of FDA and EU regulations. He has guided numerous cosmetic companies through regulatory compliance and product registration processes.", expertise: ["FDA Compliance", "EU Regulations", "Safety Assessment", "Labeling Requirements"] },
  { id: 18, name: "Dr. Sophie Martin", role: "Product Development Scientist", industry: "Cosmetics", rating: 4.8, country: "Switzerland", rate: "$150/hr", experience: "Natural and organic cosmetics development", image: "https://i.pravatar.cc/400?img=17", bio: "Dr. Sophie Martin specializes in natural and organic cosmetics development. She has extensive experience with botanical extracts, sustainable sourcing, and clean beauty formulations that meet international organic standards.", expertise: ["Natural Cosmetics", "Organic Certification", "Botanical Extracts", "Clean Beauty"] },
];

export default async function ExpertProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const expert = allExperts.find((e) => e.id === parseInt(id));

  if (!expert) {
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

      {/* Profile Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Profile Card */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-4">
                <Image
                  src={expert.image}
                  alt={expert.name}
                  width={192}
                  height={192}
                  className="object-cover"
                  unoptimized
                />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">{expert.name}</h1>
              <p className="text-gray-600 text-center mb-4">{expert.role}</p>
              
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{expert.rating}</span>
                  <span className="text-gray-500">rating</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{expert.country}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{expert.rate}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{expert.industry}</span>
                </div>
              </div>

              <button className="w-full py-3 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors font-medium mb-3">
                Request Consultation
              </button>
              <button className="w-full py-3 px-4 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors font-medium">
                Contact Expert
              </button>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-8 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-700 leading-relaxed mb-6">{expert.bio}</p>

              <h3 className="text-lg font-bold text-gray-900 mb-3">Experience</h3>
              <p className="text-gray-700 mb-6">{expert.experience}</p>

              <h3 className="text-lg font-bold text-gray-900 mb-3">Areas of Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {expert.expertise.map((skill, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
