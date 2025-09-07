# SoundScribe Health - Your AI Health Companion

**Tagline:** Understand, Remember, Act on your health journey.

SoundScribe Health is a Base MiniApp that helps individuals manage their health by providing AI-powered summaries of doctor visits, a personal audio health archive, and proactive health action plans.

## 🌟 Features

### Core Features
- **AI-Powered Visit Summaries**: Automatically transcribes and generates concise, actionable summaries from uploaded audio recordings of doctor visits
- **Personal Health Audio Archive**: A secure and searchable repository for all health-related audio notes and visit summaries
- **Personalized Health Action Plans**: Extracts and formalizes treatment plans, medication schedules, and follow-up actions
- **Symptom & Medication Check-ins**: Proactive prompts to record changes in symptoms or log medication intake

### Base MiniApp Features
- **Farcaster Frame Integration**: Upload audio and view summaries directly from Farcaster
- **Base Wallet Integration**: Secure authentication and data ownership
- **Decentralized Storage**: Store health data on IPFS/Arweave for permanent access
- **Cross-Platform Access**: Works seamlessly across web and mobile

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Base wallet for authentication
- API keys for AI services (OpenAI, AssemblyAI)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd soundscribe-health
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys and configuration:
   ```env
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   NEYNAR_API_KEY=your_neynar_api_key
   OPENAI_API_KEY=your_openai_api_key
   ASSEMBLYAI_API_KEY=your_assemblyai_api_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Architecture

### Tech Stack
- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **Base Integration**: OnchainKit, MiniKit SDK
- **AI Services**: OpenAI GPT-4, AssemblyAI
- **Storage**: IPFS/Arweave for decentralized storage
- **Authentication**: Base Wallet, Farcaster ID

### Project Structure
```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── frame/         # Farcaster frame endpoints
│   │   ├── upload/        # Audio upload handling
│   │   └── summaries/     # Summary management
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── AppShell.tsx      # Main app layout
│   ├── AudioUploader.tsx # Audio upload component
│   ├── SummaryCard.tsx   # Summary display
│   └── ActionItem.tsx    # Action item management
├── lib/                  # Utility functions
├── types/               # TypeScript definitions
└── hooks/              # Custom React hooks
```

## 🎨 Design System

### Color Palette
- **Primary**: `hsl(220 80% 50%)` - Main brand color
- **Accent**: `hsl(170 80% 45%)` - Secondary actions
- **Background**: `hsl(225 10% 95%)` - Page background
- **Surface**: `hsl(0 0% 100%)` - Card backgrounds
- **Text**: `hsl(220 10% 20%)` - Primary text
- **Muted**: `hsl(220 10% 50%)` - Secondary text

### Typography
- **Display**: `text-3xl font-extrabold` - Page titles
- **Heading**: `text-xl font-bold` - Section headers
- **Body**: `text-base leading-7` - Regular content

### Components
All components follow the design system tokens and are built with accessibility in mind.

## 📱 Base MiniApp Integration

### Farcaster Frames
The app provides three main frame interactions:
1. **Upload Audio**: Direct audio upload from Farcaster
2. **View Summaries**: Browse recent health summaries
3. **Action Plan**: Check pending health actions

### Frame Endpoints
- `GET/POST /api/frame/upload` - Audio upload frame
- `GET/POST /api/frame/summaries` - Summaries view frame
- `GET/POST /api/frame/actions` - Action plan frame

## 🔐 Privacy & Security

### Data Protection
- **End-to-End Encryption**: All audio files encrypted before storage
- **Decentralized Storage**: Health data stored on IPFS/Arweave
- **User Ownership**: Users maintain full control of their data
- **HIPAA Considerations**: Designed with healthcare privacy in mind

### Authentication
- Base Wallet integration for secure authentication
- Farcaster ID for social features
- No passwords or centralized accounts required

## 🚀 Deployment

### Vercel Deployment (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
```env
NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
NEYNAR_API_KEY=your_production_neynar_key
OPENAI_API_KEY=your_production_openai_key
ASSEMBLYAI_API_KEY=your_production_assemblyai_key
```

## 🧪 Testing

### Running Tests
```bash
npm run test
# or
yarn test
```

### Test Coverage
- Unit tests for utility functions
- Component tests with React Testing Library
- Integration tests for API endpoints
- E2E tests with Playwright

## 📊 Business Model

### Subscription Tiers
- **Free**: 2 summaries/month, basic features
- **Pro ($5/month)**: Unlimited summaries, advanced search, priority processing
- **Enterprise ($15/month)**: Family sharing, clinic integration, advanced analytics

### Revenue Streams
- Monthly/annual subscriptions
- Premium AI features
- Healthcare provider partnerships
- Data insights (anonymized)

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Standards
- TypeScript for type safety
- ESLint + Prettier for code formatting
- Conventional commits for clear history
- Component documentation with Storybook

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation
- [Base MiniApp Documentation](https://docs.base.org/base-app/build-with-minikit/quickstart)
- [OnchainKit Documentation](https://onchainkit.xyz/)
- [Farcaster Frames Documentation](https://docs.farcaster.xyz/reference/frames/spec)

### Community
- [Discord Community](https://discord.gg/soundscribe)
- [Twitter Updates](https://twitter.com/soundscribehealth)
- [GitHub Issues](https://github.com/your-org/soundscribe-health/issues)

### Contact
- Email: support@soundscribehealth.com
- Website: https://soundscribehealth.com

---

**Built with ❤️ for the Base ecosystem and healthcare innovation.**
