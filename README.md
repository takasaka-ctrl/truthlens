# TruthLens - AI Fact-Check Browser Extension

**Real-time credibility analysis for social media posts and articles**

![Version](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Overview

TruthLens is a Chrome browser extension that provides instant credibility assessments for posts on X (Twitter). It analyzes text content, linked sources, and language patterns to help users identify potentially misleading information.

**🚧 This is a prototype with mock analysis.** The production version will integrate real AI models and credibility databases.

## Features

- ✅ **Inline Credibility Badges**: Visual indicators (🟢🟡🔴) next to posts
- ✅ **Detailed Analysis**: Hover tooltip with reasons, sources, and claims
- ✅ **Source Evaluation**: Automatic credibility scoring of linked articles
- ✅ **Bias Detection**: Identifies emotional language and manipulation patterns
- ✅ **Clean UI**: Professional design inspired by Linear and Notion
- ✅ **Privacy-First**: All analysis happens locally (no data sent to servers in this prototype)

## Installation

### Developer Mode (Chrome)

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/truthlens.git
   cd truthlens
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable "Developer mode" (toggle in top-right)

4. Click "Load unpacked" and select the `truthlens` folder

5. Visit [x.com](https://x.com) or [twitter.com](https://twitter.com) to see TruthLens in action

### Chrome Web Store (Coming Soon)

Production version will be available on the Chrome Web Store after AI integration and testing.

## How It Works

### Current Prototype (v0.1)

**Mock Analysis Engine**: Rule-based credibility scoring using:
- Known source credibility database (NYT, Reuters, BBC, etc.)
- Language pattern detection (clickbait, emotional appeals)
- Claim extraction heuristics
- Link analysis

**Limitations**:
- No real AI/LLM integration
- Limited source database
- Basic claim detection
- No cross-referencing with fact-check databases

### Production Roadmap (v1.0)

1. **AI Integration**: GPT-4/Claude for semantic analysis
2. **Credibility Database**: Partnership with FactCheck.org, Snopes, NewsGuard
3. **Real-time Cross-Checking**: Compare claims across multiple sources
4. **Expert Network**: Crowdsourced verification from domain experts
5. **Learning Loop**: User feedback to improve accuracy

## Tech Stack

- **Manifest V3** Chrome Extension
- **Vanilla JavaScript** (no frameworks for performance)
- **Content Script** DOM observation and badge injection
- **Background Service Worker** Extension lifecycle management
- **CSS3** Professional styling with dark mode support

## File Structure

```
truthlens/
├── manifest.json       # Extension configuration
├── content.js          # DOM monitoring and badge injection
├── background.js       # Service worker for extension lifecycle
├── trust-engine.js     # Mock credibility analysis logic
├── popup.html          # Extension icon popup UI
├── popup.js            # Popup interaction logic
├── styles.css          # Professional styling
└── README.md           # This file
```

## Design Philosophy

**No "AI Aesthetic"**: Deliberately avoiding:
- Gradient backgrounds
- Glow effects
- Futuristic fonts
- Purple/neon color schemes

**Professional & Trustworthy**: Inspired by:
- Linear (project management)
- Notion (productivity)
- Apple HIG (Human Interface Guidelines)

**Principles**:
- Clean typography (system fonts)
- Subtle animations
- Neutral color palette
- High contrast for accessibility
- Dark mode support

## Usage

1. **Browse X/Twitter normally**
2. **Look for badges** next to posts: 🟢 High 🟡 Medium 🔴 Low credibility
3. **Click badge** to see detailed analysis with:
   - Credibility reasons
   - Detected claims
   - Source evaluation
4. **Adjust settings** via extension icon popup

## Development

### Local Testing

```bash
# No build step required - pure HTML/CSS/JS
# Just reload extension in chrome://extensions after changes
```

### Adding New Sources

Edit `trust-engine.js`:

```javascript
this.sourceCredibility = {
  'yourdomain.com': 0.85, // Score between 0-1
  // ... more sources
};
```

### Customizing Analysis

Modify `trust-engine.js` → `analyze()` method for different scoring logic.

## Roadmap

### v0.2 - Enhanced Prototype
- [ ] Icon pack (16px, 48px, 128px)
- [ ] Settings page (custom rules, whitelist/blacklist)
- [ ] Export analysis history

### v1.0 - Production
- [ ] Real AI integration (OpenAI/Anthropic API)
- [ ] Credibility database (NewsGuard, Media Bias/Fact Check)
- [ ] Firefox and Edge support
- [ ] User feedback mechanism
- [ ] Privacy policy & terms

### v2.0 - Advanced Features
- [ ] Support for Reddit, Facebook, LinkedIn
- [ ] Community verification network
- [ ] Browser history analysis ("most misleading sites visited")
- [ ] Contextual fact-checking (auto-search for debunks)

## Privacy & Security

**Current Prototype**:
- ✅ All analysis happens locally in your browser
- ✅ No data sent to external servers
- ✅ No tracking or analytics
- ✅ Open source for transparency

**Production Considerations**:
- API calls will be required for real-time AI analysis
- User settings stored locally via Chrome Storage API
- No personal data collection beyond anonymous usage stats
- Full privacy policy before public release

## Contributing

This is currently a prototype. Contributions welcome after v1.0 roadmap is finalized.

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Inspired by [NewsGuard](https://www.newsguard.tech/)
- Design influenced by Linear and Notion
- Built with Claude AI assistance

## Contact

- **Issues**: [GitHub Issues](https://github.com/yourusername/truthlens/issues)
- **Email**: your.email@example.com
- **Twitter**: [@yourusername](https://twitter.com/yourusername)

---

**⚠️ Disclaimer**: This is an experimental prototype. Do not rely solely on TruthLens for critical fact-checking. Always verify important information through multiple reputable sources.
