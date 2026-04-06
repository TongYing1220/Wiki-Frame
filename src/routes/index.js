// routes/index.js - 路由配置
import Home from '../pages/Home';
import About from '../pages/About';
import Project from '../pages/Project';
import Design from '../pages/Design';
import Model from '../pages/Model';
import Results from '../pages/Results';
import Parts from '../pages/Parts';
import Safety from '../pages/Safety';
import HumanPractice from '../pages/HumanPractice';
import Collaborations from '../pages/Collaborations';
import Notebook from '../pages/Notebook';
import Awards from '../pages/Awards';

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/project', component: Project },
  { path: '/design', component: Design },
  { path: '/model', component: Model },
  { path: '/results', component: Results },
  { path: '/parts', component: Parts },
  { path: '/safety', component: Safety },
  { path: '/human-practice', component: HumanPractice },
  { path: '/collaborations', component: Collaborations },
  { path: '/notebook', component: Notebook },
  { path: '/awards', component: Awards }
];

export default routes;