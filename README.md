<<<<<<< HEAD
# Resourcehub
=======
# ResearchHub - AI-Powered Research Marketplace

A complete, production-ready frontend for a research freelance marketplace platform similar to Upwork/Fiverr but exclusively for research and innovation projects.

## 🚀 Features

### **Landing Page**
- Hero section with AI matchmaking messaging
- Trust badges (Verified Experts, Confidential Collaboration, AI Matchmaking)
- Problem statement for companies/universities and researchers
- How it works (Client & Researcher flows)
- Categories grid (200+ research domains)
- Testimonials and social proof
- Professional footer with legal links

### **Authentication System**
- Clean login/register pages
- Client vs Researcher account types
- Google OAuth integration (UI)
- OTP verification (UI)
- Password strength validation

### **Client Dashboard**
- Overview with stats (Active Projects, Proposals, Escrow Funds)
- Multi-step project posting form:
  - Project basics (title, intro)
  - Requirements (description, skills)
  - Deliverables & budget (timeline, budget slider)
  - Confidentiality (NDA, file upload)
- AI-recommended researchers after posting
- Project management interface
- Escrow payment system
- Secure messaging

### **Researcher Dashboard**
- Overview with earnings and recommendations
- AI-matched project suggestions
- Bidding interface with proposal forms
- Profile management
- Verification system (ID, degrees, publications)
- Certification programs with progress tracking
- Earnings breakdown with commission transparency

### **Project System**
- Project listing with advanced filters
- Detailed project pages
- Bidding system for researchers
- Milestone-based delivery tracking
- Status management (active, completed, dispute)

### **Messaging & Collaboration**
- Secure chat interface
- File sharing with security warnings
- Anonymized user names (BN-XXXX, RM-XXXX)
- End-to-end encryption indicators
- No external links policy enforcement

### **Payment & Escrow**
- Client escrow management
- Milestone-based fund release
- Researcher earnings tracking
- Platform commission (10%) transparency
- Withdrawal management
- Payment history and tax documents

### **Verification & Certification**
- Document upload (ID, degrees, CV)
- Publication verification
- Multi-step verification process
- Certification programs with courses
- Achievement system
- Digital certificates with blockchain verification

### **Admin Dashboard**
- Platform metrics and analytics
- User management with filters
- Project oversight
- Payment monitoring
- Verification queue management
- Dispute resolution interface
- System status monitoring

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: ShadCN UI (Radix UI primitives)
- **Icons**: Lucide React
- **Animations**: Framer Motion (subtle)
- **Date Handling**: date-fns
- **Form Validation**: React Hook Form + Zod

## 📁 Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin dashboard
│   │   ├── dashboard/
│   │   └── layout.tsx
│   ├── auth/                     # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── client/                   # Client dashboard
│   │   ├── dashboard/
│   │   ├── post-project/
│   │   ├── payments/
│   │   └── layout.tsx
│   ├── researcher/               # Researcher dashboard
│   │   ├── dashboard/
│   │   ├── earnings/
│   │   ├── verification/
│   │   ├── certification/
│   │   └── layout.tsx
│   ├── projects/                 # Project system
│   │   ├── [id]/
│   │   │   └── bid/
│   │   └── page.tsx
│   ├── messages/                 # Messaging system
│   │   └── [id]/
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Landing page
├── components/
│   ├── layout/                   # Layout components
│   │   ├── header.tsx
│   │   └── footer.tsx
│   ├── sections/                 # Landing page sections
│   │   ├── hero.tsx
│   │   ├── trust-badges.tsx
│   │   ├── problem-statement.tsx
│   │   ├── how-it-works.tsx
│   │   ├── categories-grid.tsx
│   │   ├── testimonials.tsx
│   │   └── why-us.tsx
│   └── ui/                       # ShadCN UI components
├── lib/
│   ├── mock-data.ts              # Sample data
│   └── utils.ts                  # Utilities
└── hooks/                        # Custom hooks
```

## 🎨 Design System

### **Colors**
- **Primary**: Indigo/Deep Blue (#4F46E5)
- **Background**: White with soft gray (#F9FAFB)
- **Accent**: Green for success, Red for alerts
- **Text**: Gray scale (900, 600, 500, 400)

### **Typography**
- Clean, readable fonts (Inter/Geist style)
- Proper hierarchy with consistent spacing
- Professional, academic feel

### **Components**
- Rounded cards with soft shadows
- Subtle animations and transitions
- Consistent spacing (4px grid)
- Accessible color contrasts
- Mobile-first responsive design

## 🔧 Key Features Implementation

### **AI Matching System (UI)**
- Displays "95% Match" badges
- Shows recommended researchers/projects
- AI-powered suggestions in dashboards

### **Verification System**
- Multi-step verification process
- Document upload with progress tracking
- Status badges (Verified, Pending, etc.)
- Publication link verification

### **Escrow Protection**
- Visual fund flow representation
- Milestone-based release system
- Security badges and trust indicators
- Commission transparency

### **Professional UX**
- Loading states and skeletons
- Empty states with helpful messaging
- Error handling with user-friendly messages
- Success confirmations and progress feedback

## 🚦 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:3000`

## 📱 Responsive Design

- **Mobile**: Optimized for phones (320px+)
- **Tablet**: Enhanced for tablets (768px+)
- **Desktop**: Full experience (1024px+)
- **Large screens**: Optimized for 1440px+

## 🔒 Security Features (UI)

- Escrow protection indicators
- Secure messaging warnings
- File upload security notices
- NDA and confidentiality options
- Verification badges and trust signals

## 📊 Mock Data

The application includes comprehensive mock data for:
- User profiles (clients and researchers)
- Projects across various categories
- Payment and escrow transactions
- Messages and conversations
- Verification and certification data

## 🎯 Production Ready Features

- **SEO Optimized**: Proper meta tags and structure
- **Accessibility**: WCAG compliant components
- **Performance**: Optimized images and lazy loading
- **Error Boundaries**: Graceful error handling
- **Type Safety**: Full TypeScript coverage
- **Code Quality**: ESLint and Prettier configured

## 🔮 Future Enhancements

- Real-time messaging with WebSockets
- Advanced search and filtering
- Video call integration
- Mobile app development
- API integration
- Payment gateway integration
- Advanced analytics dashboard

## 📄 License

This project is for demonstration purposes. All rights reserved.

---

**Built with ❤️ for the research community**
>>>>>>> master
