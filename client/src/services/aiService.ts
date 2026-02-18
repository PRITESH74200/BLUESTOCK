export interface AIResponse {
  content: string;
  type: 'insight' | 'suggestion' | 'analysis';
}

export type AIProvider = 'openai' | 'local' | 'mock';

class AIService {
  private provider: AIProvider = 'mock';

  setProvider(provider: AIProvider) {
    this.provider = provider;
  }

  async getCompletion(prompt: string): Promise<string> {
    switch (this.provider) {
      case 'openai':
        return this.callOpenAI(prompt);
      case 'local':
        return this.callLocalLLM(prompt);
      default:
        return this.generateMockResponse(prompt);
    }
  }

  private async callOpenAI(prompt: string): Promise<string> {
    // Real implementation would call backend endpoint
    try {
      const response = await fetch('/api/ai/completion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      return data.content;
    } catch (error) {
      console.error('OpenAI failed, falling back to mock');
      return this.generateMockResponse(prompt);
    }
  }

  private async callLocalLLM(prompt: string): Promise<string> {
    // Placeholder for WebLLM or similar local runner
    return "Local AI: " + this.generateMockResponse(prompt);
  }

  private generateMockResponse(prompt: string): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const p = prompt.toLowerCase();
        if (p.includes('portfolio') || p.includes('risk')) {
          resolve("Based on your Bluestock activity, you've shown a interest in tech assets. Your current risk score of 6.8 is moderate. To reach 5.0, consider shifting 10% of holdings to Treasury Bills or Gold-backed ETFs.");
        } else if (p.includes('rsi') || p.includes('indicator') || p.includes('puzzle')) {
          resolve("Ah, a great technical question! RSI (Relative Strength Index) measures the speed and change of price movements. Below 30 means 'Too many people sold, maybe time to buy'. Above 70 means 'Too many people bought, maybe too expensive'. It's like a thermometer for market hype!");
        } else if (p.includes('inflation')) {
          resolve("During inflation, cash loses value. Historical winners are: 1. Core Commodities (like Oil/Wheat), 2. Real Estate, 3. Value stocks with pricing power. Bluestock recommends exploring our 'Inflation Defense' course module.");
        } else {
          resolve("Bluestock Intelligence: Market sentiment is neutral today. I suggest reviewing your Daily Puzzle explanation for a breakdown of today's key technical concept.");
        }
      }, 1000);
    });
  }

  // Specialized AI features
  async analyzeRisk(portfolioData: any): Promise<number> {
    // Mock logic: 0-10 score
    return Math.floor(Math.random() * 10);
  }

  async generateMarketRecap(): Promise<string> {
    return "Market Recap: S&P 500 up 0.5%, Bitcoin holding $50k, Gold steady. Tech leading the rally.";
  }
}

export const aiService = new AIService();
