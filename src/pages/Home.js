import React from 'react';
import SectionTitle from '../components/SectionTitle';

const Home = () => {
  return (
    <div className="home-page">
      {/* 首页横幅 */}
      <section className="hero">
        <h1>我们的iGEM项目：XXX</h1>
        <p>利用合成生物学解决XX问题</p>
      </section>

      {/* 项目亮点 */}
      <SectionTitle title="项目亮点" />
      <div className="highlights">
        <div>创新点1</div>
        <div>创新点2</div>
      </div>
    </div>
  );
};

export default Home;