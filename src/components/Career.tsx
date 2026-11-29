import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE (AI/ML)</h4>
                <h5>VIT Bhopal</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Started my B.Tech at VIT Bhopal with an AI/ML specialization and a CGPA around 8.3. Built the foundation in Java, data structures, ML fundamentals and deep learning, then moved from tutorials to shipping real projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Automation Freelancer</h4>
                <h5>Fiverr</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Took on freelance AI automation work alongside college, building LLM-powered workflows, chatbots and agent-based tools for clients.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer (Student)</h4>
                <h5>Open to Internships</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building RAG systems, multi-agent pipelines and MCP servers with LangChain, LangGraph and FastAPI, and looking for an AI/ML internship to do it at scale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
