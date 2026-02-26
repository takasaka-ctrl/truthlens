// TrustLens - Mock Trust Evaluation Engine
// In production, this would integrate with GPT-4/Claude + credibility database

class TrustEngine {
  constructor() {
    // Mock credibility database
    this.sourceCredibility = {
      'nytimes.com': 0.92,
      'reuters.com': 0.95,
      'apnews.com': 0.93,
      'bbc.com': 0.90,
      'theguardian.com': 0.88,
      'wsj.com': 0.89,
      'npr.org': 0.91,
      'nature.com': 0.98,
      'sciencemag.org': 0.97,
      'thelancet.com': 0.96,
      'wikipedia.org': 0.75,
      'youtube.com': 0.50,
      'reddit.com': 0.55,
      'medium.com': 0.60,
      'substack.com': 0.65,
      'dailymail.co.uk': 0.45,
      'breitbart.com': 0.35,
      'infowars.com': 0.20
    };

    // Bias/manipulation indicators
    this.manipulationPatterns = [
      { pattern: /BREAKING|URGENT|SHOCKING|REVEALED/gi, weight: -0.10 },
      { pattern: /you won't believe|click here|must see/gi, weight: -0.15 },
      { pattern: /THEY don't want you to know/gi, weight: -0.20 },
      { pattern: /according to (studies|experts|sources)/gi, weight: +0.05 },
      { pattern: /peer-reviewed|published in/gi, weight: +0.10 },
      { pattern: /(allegedly|reportedly|claims)/gi, weight: +0.05 }
    ];
  }

  /**
   * Analyze post credibility
   * @param {string} text - Post text content
   * @param {Array<string>} links - URLs in the post
   * @returns {Object} Credibility assessment
   */
  analyze(text, links = []) {
    let score = 0.70; // Neutral baseline
    const reasons = [];
    const claims = this.extractClaims(text);
    const sources = this.analyzeSources(links);

    // Source credibility contribution (40% weight)
    if (sources.length > 0) {
      const avgSourceScore = sources.reduce((sum, s) => sum + s.score, 0) / sources.length;
      score = score * 0.6 + avgSourceScore * 0.4;
      
      sources.forEach(source => {
        if (source.score >= 0.85) {
          reasons.push(`✓ Reputable source: ${source.domain}`);
        } else if (source.score <= 0.40) {
          reasons.push(`⚠ Low-credibility source: ${source.domain}`);
        }
      });
    } else {
      score -= 0.10; // Penalty for no sources
      reasons.push('⚠ No sources cited');
    }

    // Text analysis (language patterns, bias indicators)
    this.manipulationPatterns.forEach(({ pattern, weight }) => {
      const matches = text.match(pattern);
      if (matches) {
        score += weight;
        if (weight < 0) {
          reasons.push(`⚠ Emotional language detected: "${matches[0]}"`);
        }
      }
    });

    // Claims extraction
    if (claims.length > 0) {
      reasons.push(`${claims.length} verifiable claim(s) identified`);
    }

    // Normalize score to 0-1 range
    score = Math.max(0, Math.min(1, score));

    return {
      score: score,
      level: this.getLevel(score),
      badge: this.getBadge(score),
      claims: claims,
      sources: sources,
      reasons: reasons,
      timestamp: Date.now()
    };
  }

  /**
   * Extract verifiable claims from text
   */
  extractClaims(text) {
    const claims = [];
    
    // Simple heuristic: sentences with specific numbers, dates, or attributions
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 20);
    
    sentences.forEach(sentence => {
      const hasNumber = /\d+%|\d+\s+(million|billion|thousand)/i.test(sentence);
      const hasDate = /\d{4}|january|february|march|april|may|june|july|august|september|october|november|december/i.test(sentence);
      const hasAttribution = /(according to|says|claims|reported)/i.test(sentence);
      
      if (hasNumber || hasDate || hasAttribution) {
        claims.push(sentence.trim());
      }
    });

    return claims.slice(0, 3); // Limit to top 3
  }

  /**
   * Analyze linked sources
   */
  analyzeSources(links) {
    return links.map(url => {
      const domain = this.extractDomain(url);
      const score = this.sourceCredibility[domain] || 0.50; // Default to neutral
      
      return {
        url: url,
        domain: domain,
        score: score,
        level: this.getLevel(score)
      };
    }).filter(s => s.domain);
  }

  /**
   * Extract domain from URL
   */
  extractDomain(url) {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname.replace(/^www\./, '');
    } catch (e) {
      return null;
    }
  }

  /**
   * Get credibility level
   */
  getLevel(score) {
    if (score >= 0.75) return 'high';
    if (score >= 0.50) return 'medium';
    return 'low';
  }

  /**
   * Get badge emoji
   */
  getBadge(score) {
    if (score >= 0.75) return '🟢';
    if (score >= 0.50) return '🟡';
    return '🔴';
  }

  /**
   * Get color for UI
   */
  getColor(score) {
    if (score >= 0.75) return '#10b981'; // green
    if (score >= 0.50) return '#f59e0b'; // amber
    return '#ef4444'; // red
  }
}

// Export for content script
window.TrustEngine = TrustEngine;
