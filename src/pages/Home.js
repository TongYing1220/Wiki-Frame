import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const features = [
  {
    title: '土壤分层',
    description: '从表层到深层，微生物在土壤层中形成稳定生态，并影响营养循环。'
  },
  {
    title: '生态共生',
    description: '微生物群落通过分泌物和酶推动植物健康与土壤活力。'
  },
  {
    title: '功能解释',
    description: '生物降解、固氮、病原拮抗等功能在土壤中持续发挥。'
  }
];

const pageLinks = [
  { path: '/about', label: 'About' },
  { path: '/project', label: 'Project' },
  { path: '/design', label: 'Design' },
  { path: '/model', label: 'Model' },
  { path: '/results', label: 'Results' },
  { path: '/parts', label: 'Parts' },
  { path: '/safety', label: 'Safety' },
  { path: '/human-practice', label: 'Human Practice' },
  { path: '/collaborations', label: 'Collaborations' },
  { path: '/notebook', label: 'Notebook' },
  { path: '/awards', label: 'Awards' }
];

const Home = () => {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    items.forEach((item) => observer.observe(item));
    return () => items.forEach((item) => observer.unobserve(item));
  }, []);

  return (
    <div className="home-page">
      <section className="home-section hero-section">
        <div className="soil-background" />
        <div className="soil-layer" />
        <div className="microbe-swarm">
          {Array.from({ length: 6 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>

        <div className="hero-copy">
          <h1>土壤微生物·iGEM Wiki</h1>
          <p>
            以微观生命为切入，展示土壤分层生态、功能解读和科研人物，打造沉浸式项目首页体验。
          </p>
        </div>
      </section>

      <section className="home-section headline-section">
        <div className="scene">
          <div className="microbe-hero">
            <div className="microbe-icon" />
          </div>

          <div className="feature-cards">
            {features.map((feature) => (
              <article key={feature.title} className="feature-card reveal-on-scroll">
                <h2>{feature.title}</h2>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section function-section">
        <div className="function-bubble reveal-on-scroll">
          <h2>微生物功能放大解释</h2>
          <p>
            这些细小生命在土壤中扮演“分解者”、“营养传递者”和“稳定器”的角色：它们分解有机物、释放矿物质、调节菌群结构，并帮助植物更好地吸收养分。
          </p>
        </div>
      </section>

      <section className="home-section research-section">
        <div className="research-grid">
          <div className="research-figure reveal-on-scroll">
            <div className="scientist">
              <div className="details">
                <span className="detail-spot" />
                <span className="detail-spot" />
                <span className="detail-spot" />
              </div>
            </div>
          </div>

          <div className="research-copy reveal-on-scroll">
            <h2>科研视角：微生物与土壤的对话</h2>
            <p>
              研究人员通过观察微生物群落结构与功能变化，揭示土壤生态的健康程度，推动农业与环境修复研究。
            </p>
            <div className="dna-lines">
              <div className="dna-node">A</div>
              <div className="dna-node">T</div>
              <div className="dna-node">G</div>
              <div className="dna-node">C</div>
            </div>
            <div className="page-buttons">
              {pageLinks.map((page) => (
                <Link key={page.path} to={page.path}>{page.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
