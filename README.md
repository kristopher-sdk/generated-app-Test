# RetroCalc - A Nostalgic Calculator Experience

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/kristopher-sdk/generated-app-Test)

A visually stunning, retro-themed calculator web application that combines the charm of 90s computing aesthetics with smooth, modern interactions. RetroCalc features pixel-perfect design elements, glitch effects, neon color schemes, and a CRT monitor-inspired interface that makes basic arithmetic feel like a journey back to the golden age of personal computing.

## ✨ Features

- **Retro CRT Aesthetic**: Authentic 90s computing experience with scanline effects and neon glows
- **Full Calculator Functionality**: Complete support for basic arithmetic operations (addition, subtraction, multiplication, division)
- **Advanced Operations**: Decimal numbers, sign toggling, percentage calculations, and clear/delete functions
- **Dual Input Methods**: Support for both keyboard input and touch/click interactions
- **Smooth Animations**: Delightful micro-interactions with haptic-style feedback on button presses
- **Responsive Design**: Flawless experience across mobile, tablet, and desktop devices
- **Error Handling**: Graceful handling of edge cases like division by zero with visual feedback
- **Dark/Light Theme**: Built-in theme toggle for user preference

## 🎨 Design Highlights

- **Electric Cyan** (#00FFFF), **Hot Magenta** (#FF00FF), and **Lime Green** (#00FF00) neon accents
- Pixel-perfect gradient backgrounds with purple/indigo themes
- Authentic retro fonts (VT323, Press Start 2P)
- Animated gradient mesh background with dot matrix patterns
- Interactive button states with scale and glow effects

## 🚀 Technology Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS 3** - Utility-first styling
- **Framer Motion 12** - Smooth animations
- **Zustand 5** - Lightweight state management
- **React Router DOM 6** - Client-side routing
- **Shadcn/ui** - Beautiful, accessible component library
- **Lucide React** - Icon system

### Backend & Infrastructure
- **Cloudflare Workers** - Edge computing platform
- **Hono** - Lightweight web framework
- **Vite 6** - Lightning-fast build tool
- **Wrangler** - Cloudflare deployment CLI

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting
- **PostCSS & Autoprefixer** - CSS processing

## 📋 Prerequisites

- [Bun](https://bun.sh/) (latest version recommended)
- Node.js 18+ (for compatibility)
- A Cloudflare account (for deployment)

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd retrocalc
```

2. **Install dependencies**
```bash
bun install
```

3. **Start the development server**
```bash
bun run dev
```

The application will be available at `http://localhost:3000`

## 💻 Development

### Available Scripts

- `bun run dev` - Start development server with hot reload
- `bun run build` - Build for production
- `bun run preview` - Preview production build locally
- `bun run lint` - Run ESLint for code quality
- `bun run deploy` - Build and deploy to Cloudflare Workers

### Project Structure

```
src/
├── components/
│   ├── calculator/       # Calculator-specific components
│   │   ├── Display.tsx
│   │   ├── CalcButton.tsx
│   │   └── ButtonGrid.tsx
│   ├── effects/          # Visual effects
│   │   └── RetroBackground.tsx
│   ├── layout/           # Layout components
│   └── ui/               # Shadcn UI components
├── hooks/
│   └── useCalculator.ts  # Calculator logic hook
├── store/
│   └── calculatorStore.ts # Zustand state management
├── pages/
│   └── HomePage.tsx      # Main calculator page
└── lib/
    └── utils.ts          # Utility functions
```

### Keyboard Shortcuts

- **Numbers (0-9)**: Input digits
- **Operators (+, -, *, /)**: Perform operations
- **Enter/=**: Calculate result
- **Escape**: Clear all
- **Backspace**: Delete last digit
- **%**: Percentage calculation
- **+/-**: Toggle sign

## 🎯 Usage

### Basic Operations

1. Click or type numbers to input values
2. Select an operator (+, -, ×, ÷)
3. Input the second number
4. Press '=' or Enter to see the result

### Special Functions

- **AC (All Clear)**: Resets the calculator completely
- **DEL (Delete)**: Removes the last entered digit
- **+/-**: Toggles between positive and negative numbers
- **%**: Converts the current number to a percentage

### Error States

- Division by zero displays "ERROR" with a glitch effect
- Maximum display length is enforced to prevent overflow
- All errors can be cleared with the AC button

## 🌐 Deployment

### Deploy to Cloudflare Workers

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/kristopher-sdk/generated-app-Test)

#### Manual Deployment

1. **Login to Cloudflare**
```bash
bunx wrangler login
```

2. **Build and deploy**
```bash
bun run deploy
```

3. **Configure custom domain (optional)**
```bash
bunx wrangler domains add <your-domain.com>
```

#### Environment Setup

The application uses Cloudflare Workers with the following configuration:
- **Compatibility Date**: 2025-04-24
- **Assets**: Single-page application mode
- **API Routes**: `/api/*` prefix for backend endpoints

### Production Considerations

- All assets are served from Cloudflare's edge network
- Zero cold starts with Workers
- Automatic HTTPS and global CDN
- Built-in DDoS protection

## 🎨 Customization

### Color Palette

Modify the retro color scheme in `tailwind.config.js`:

```javascript
colors: {
  'electric-cyan': '#00FFFF',
  'hot-magenta': '#FF00FF',
  'lime-green': '#00FF00',
  'deep-space': '#0A0E27',
  'dark-purple': '#1A0B2E',
}
```

### Fonts

Update retro fonts in `src/index.css`:

```css
@font-face {
  font-family: 'VT323';
  src: url('path-to-font');
}
```

### Animations

Customize animations in `tailwind.config.js` under `keyframes` and `animation` sections.

## 🐛 Troubleshooting

### Common Issues

**Calculator not responding to keyboard input**
- Ensure the calculator component is focused
- Check browser console for JavaScript errors

**Display showing incorrect values**
- Clear the calculator with AC button
- Refresh the page to reset state

**Deployment fails**
- Verify Cloudflare authentication: `bunx wrangler whoami`
- Check `wrangler.jsonc` configuration
- Ensure all dependencies are installed

## 📄 License

This project is built using the Cloudflare Workers React template and follows standard open-source practices.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues and pull requests.

## 🙏 Acknowledgments

- Built with [Cloudflare Workers](https://workers.cloudflare.com/)
- UI components from [Shadcn/ui](https://ui.shadcn.com/)
- Icons by [Lucide](https://lucide.dev/)
- Inspired by classic 90s computing aesthetics

---

**Built with ❤️ using Cloudflare Workers and React**