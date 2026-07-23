export default function Home() {
  return (
    <main className="container">
      <div className="badge">
        <span className="pulse-dot"></span>
        <span>Deployed via AI Agent</span>
      </div>

      <h1>
        Automated <br />
        <span className="gradient-text">Vercel + GitHub Actions</span>
      </h1>

      <p className="subtitle">
        This Next.js application was onboarded, configured, and deployed automatically using our Multi-Provider AI Agent.
      </p>

      <div className="grid">
        <div className="card">
          <div className="card-icon">⚡</div>
          <h3>Instant Deployment</h3>
          <p>Automated repository validation, Vercel project linking, and GitHub Actions CI/CD generation.</p>
        </div>

        <div className="card">
          <div className="card-icon">🔐</div>
          <h3>Sodium Encryption</h3>
          <p>Client-side libsodium PyNaCl sealed box encryption for zero-trust GitHub Secrets creation.</p>
        </div>

        <div className="card">
          <div className="card-icon">🤖</div>
          <h3>Multi-Provider AI</h3>
          <p>Powered by Gemini 2.0 Flash, Claude 3.5 Sonnet, and OpenAI GPT-4o with MCP server support.</p>
        </div>
      </div>

      <footer>
        <p>© 2026 AI Deployment Agent • Built with Next.js App Router</p>
      </footer>
    </main>
  );
}
