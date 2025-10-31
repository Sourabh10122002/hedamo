# Hedamo Platform

**AI-Powered Product Transparency & Supply Chain Analytics Dashboard**

Hedamo is a comprehensive platform designed to help businesses track, analyze, and improve product transparency through AI-driven insights and supply chain analytics. Built with modern web technologies, it provides a seamless experience for managing product data, certifications, and transparency scores.

## 🌟 Features

### Core Functionality
- **Product Management**: Add, view, and manage products with detailed information
- **Transparency Scoring**: AI-powered scoring system for product transparency
- **Supply Chain Analytics**: Comprehensive analytics and reporting tools
- **Certification Tracking**: Manage and track product certifications
- **AI Insights**: Intelligent recommendations and trend analysis

### Dashboard & Analytics
- **Interactive Dashboard**: Real-time overview of product metrics and KPIs
- **Advanced Analytics**: Detailed analytics with customizable time ranges
- **Visual Reports**: Generate and export comprehensive reports
- **Trend Analysis**: AI-powered insights into market trends and opportunities

### User Experience
- **Dark/Light Mode**: Full theme support with system preference detection
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS
- **Smooth Animations**: Enhanced user experience with Framer Motion

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hedamo
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🏗️ Architecture

### Tech Stack
- **Framework**: Next.js 16.0.1 (App Router)
- **Runtime**: React 19.2.0
- **Language**: TypeScript 5+
- **Styling**: Tailwind CSS 4
- **UI Components**: Headless UI, Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion
- **State Management**: React Context API

### Project Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── analytics/         # Analytics dashboard
│   ├── insights/          # AI insights page
│   ├── products/          # Product management
│   │   └── add/          # Product creation wizard
│   ├── reports/           # Reports and exports
│   ├── settings/          # User settings
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Dashboard home
├── components/            # Reusable UI components
│   ├── charts/           # Chart components
│   ├── dashboard/        # Dashboard-specific components
│   ├── layout/           # Layout components (Sidebar, Header)
│   └── products/         # Product-related components
├── contexts/             # React contexts
│   └── ThemeContext.tsx  # Theme management
├── data/                 # Mock data and API functions
├── lib/                  # Utility functions
└── types/                # TypeScript type definitions
```

## 📱 Pages & Features

### Dashboard (`/`)
- Overview of key metrics and KPIs
- Recent products list
- Transparency score visualization
- Quick access to main features

### Products (`/products`)
- Comprehensive product table with sorting and filtering
- Product analytics and insights
- Bulk operations and management tools

### Add Product (`/products/add`)
- Multi-step product creation wizard
- Basic information, ingredients, and certifications
- AI-powered validation and suggestions
- Review and confirmation step

### Analytics (`/analytics`)
- Detailed analytics dashboard
- Customizable time ranges and filters
- Score distribution and category breakdown
- Performance metrics and trends

### AI Insights (`/insights`)
- AI-generated recommendations
- Market trend analysis
- Improvement opportunities
- Risk assessments and alerts

### Reports (`/reports`)
- Generate custom reports
- Export functionality (PDF, CSV)
- Scheduled report generation
- Historical report access

### Settings (`/settings`)
- User profile management
- Notification preferences
- Security settings
- Theme and appearance options
- Integration management

## 🎨 Design System

### Theme Support
- **Light Mode**: Clean, professional appearance
- **Dark Mode**: Reduced eye strain for extended use
- **System Preference**: Automatic theme detection
- **Persistent**: Theme preference saved locally

### Color Palette
- **Primary**: Blue gradient (blue-600 to purple-600)
- **Success**: Green variants
- **Warning**: Yellow/Orange variants
- **Error**: Red variants
- **Neutral**: Gray scale for backgrounds and text

### Components
- **Cards**: Consistent spacing and shadows
- **Buttons**: Multiple variants and states
- **Forms**: Accessible input components
- **Charts**: Interactive data visualizations
- **Tables**: Sortable and filterable data tables

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific configuration:
```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
```

### Tailwind Configuration
The project uses Tailwind CSS 4 with custom configuration in `tailwind.config.js`:
- Custom color palette
- Extended spacing and sizing
- Dark mode support
- Custom animations

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with each push

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

### Build for Production
```bash
npm run build
npm run start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation
- Review existing issues and discussions

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
