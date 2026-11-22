const experiences = [
  {
    company: 'Medtronic',
    role: 'Full Stack Java Developer with AI Integration',
    period: 'Nov 2024 - Present',
    location: 'USA',
    description:
      "Building AI-assisted enterprise platforms, a service management system and a clinical procedure guidance tool, combining Spring Boot backends with Retrieval-Augmented Generation pipelines powered by AWS Bedrock.",
    achievements: [
      'Built the 4-step RAG retrieval workflow (authentication, document-permission validation, authorized retrieval via AWS OpenSearch, and context preparation) before requests reach AWS Bedrock, tuning chunk sizes and metadata filters to cut irrelevant retrieved sections by ~26%',
      'Integrated AWS Bedrock for knowledge search, summarization, and draft generation across both platforms, returning AI responses with supporting document citations to the React frontend',
      'Added fallback handling for weak or incomplete retrieval, reducing unsupported-response findings by ~27%, and maintained a curated RAG evaluation and regression question set to validate retrieval quality and citation accuracy',
      'Built REST APIs connecting React and Spring Boot services to PostgreSQL and RAG components with JWT authentication and role-based authorization, cutting integration defects by ~19% and access-control defects by ~21%',
      'On the Clinical Procedure Guidance platform, used PostgreSQL with pgvector for embedding storage and similarity search, cutting p95 vector-search latency by ~38% and median document-prep time by ~34%',
      'Supported Docker/Jenkins deployments across AWS ECS and Kubernetes, and used AI coding assistants (Claude Code, Cursor, GitHub Copilot) to troubleshoot integration issues and draft JUnit 5/Mockito tests, reviewing generated output against application requirements',
    ],
    tech: ['Java 17', 'Spring Boot', 'Spring Security', 'RAG', 'PostgreSQL', 'pgvector', 'AWS Bedrock', 'AWS OpenSearch', 'React', 'JWT', 'AWS ECS', 'Kubernetes', 'Docker'],
  },
  {
    company: 'Wipro',
    role: 'Java Full Stack Developer',
    period: 'Feb 2022 - Jul 2024',
    location: 'Hyderabad, India',
    description:
      "Worked across the HP Client account's enterprise service-management and customer-service/order-management platforms, built on Spring Boot microservices with Angular SPAs, Kafka messaging, and relational/NoSQL databases.",
    achievements: [
      'Built Spring Boot microservices and REST APIs for service-management and order workflows, with DTOs and centralized exception handling cutting recurring API defects by ~20%',
      'Developed Angular SPA features (dashboards, searchable and filterable tables, and paginated views) across both platforms using TypeScript, Angular services, and Spring Security JWT-based role access',
      'Tuned SQL/JPA/Hibernate queries, indexes, and stored procedures, improving response times by ~23-24% across both platforms',
      'Automated service-request CSV export validation with Python, cutting manual validation time from 40 to 18 minutes per file (~55%)',
      'Implemented Kafka producers and consumers for event-driven order-status updates, with MongoDB for flexible workflow metadata alongside the relational database',
      'Added timeouts, retries, and idempotent handling for downstream REST calls, reducing repeat incident investigations by ~17%, and supported Jenkins CI/CD building Docker images deployed to AWS EC2',
    ],
    tech: ['Java 17', 'Spring Boot', 'Angular', 'TypeScript', 'Kafka', 'MongoDB', 'MySQL', 'Jenkins', 'Docker', 'AWS EC2'],
  },
  {
    company: 'Bajaj Finserv',
    role: 'Java Developer',
    period: 'Feb 2020 - Jan 2022',
    location: 'Hyderabad, India',
    description:
      'Developed and maintained backend modules for a loan servicing application used to manage customer loan accounts, repayment information, and servicing requests.',
    achievements: [
      'Built REST APIs for retrieving loan and customer details, updating repayment information, and handling servicing requests',
      'Implemented business logic with Java OOP, Collections, and Streams, and used Hibernate/JPA and SQL across customer, loan, and repayment tables',
      'Used Java concurrency utilities and the Executor Framework (ExecutorService) to run loan-servicing tasks asynchronously without blocking the main processing flow',
      'Added request validation and exception handling to enforce business rules before processing',
      'Wrote JUnit/Mockito tests and used Postman to verify REST APIs during development',
      'Fixed defects reported during QA/UAT and supported releases by validating changes and monitoring logs post-deployment',
    ],
    tech: ['Java 8', 'Spring Boot', 'Hibernate/JPA', 'SQL', 'JUnit', 'Mockito', 'Git', 'Maven'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-fade">
          <span className="font-mono text-accent text-xs tracking-widest uppercase">Work history</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Experience</h2>
        </div>

        <div className="mt-12 space-y-12">
          {experiences.map((exp, i) => (
            <div
              key={exp.company}
              className="section-fade"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="grid sm:grid-cols-[200px_1fr] gap-4 sm:gap-8">
                {/* Left: meta */}
                <div>
                  <div className="font-mono text-xs text-accent tracking-wide uppercase">{exp.period}</div>
                  <div className="text-xs text-muted mt-1">{exp.location}</div>
                </div>

                {/* Right: content */}
                <div className="border-l border-border pl-6 relative">
                  <div
                    className="absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full bg-accent"
                    style={{ boxShadow: '0 0 8px rgba(110, 231, 183, 0.6)' }}
                  />
                  <h3 className="text-xl font-bold text-text">{exp.role}</h3>
                  <div className="text-accent-dim font-semibold text-sm mt-0.5">{exp.company}</div>
                  <p className="mt-3 text-muted text-sm leading-relaxed">{exp.description}</p>

                  <ul className="mt-4 space-y-2">
                    {exp.achievements.map((a) => (
                      <li key={a} className="flex gap-2 text-sm text-text-dim">
                        <span className="text-accent flex-shrink-0 mt-0.5">→</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span key={t} className="skill-pill">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
