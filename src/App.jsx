import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Layers3,
  Mail,
  MapPin,
  MonitorCog,
  PenTool,
  Phone,
  Sparkles,
  Workflow,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GlitchText from "./components/GlitchText.jsx";
import GooeyNav from "./components/GooeyNav.jsx";
import { portfolioImages } from "./portfolioImages.js";

gsap.registerPlugin(ScrollTrigger);

const ObjModelViewer = lazy(() => import("./components/ObjModelViewer.jsx"));

const longPortfolioSrcPattern =
  /\/full-(01|05|07|08|11|15|16|22|23|24|25|28|31|34|35|38|48|49|53)\.(jpg|jpeg|png|webp)$/i;

const isLongPortfolioItem = (item) => item.isLong || longPortfolioSrcPattern.test(item.src);

const stats = [
  { value: "5", label: "年设计经验" },
  { value: "8", label: "重点项目沉淀" },
  { value: "3", label: "设计 / AI / 管理复合身份" },
  { value: "1700", label: "px 宽屏作品集版心" },
];

const heroVideos = [
  {
    id: "video-02",
    number: "01",
    title: "Scene 01",
    label: "AI 影像",
    src: "/assets/hero-video-02.mp4",
  },
  {
    id: "video-01",
    number: "02",
    title: "Scene 02",
    label: "视觉生成",
    src: "/assets/hero-preview-download.jpg",
    preview: "/assets/hero-preview-download.jpg",
  },
  {
    id: "video-03",
    number: "03",
    title: "Scene 03",
    label: "产品视觉",
    src: "/assets/hero-preview-bottle.jpg",
    preview: "/assets/hero-preview-bottle.jpg",
  },
  {
    id: "video-04",
    number: "04",
    title: "Scene 04",
    label: "Product Render",
    src: "/assets/hero-preview-lipstick.webp",
    preview: "/assets/hero-preview-lipstick.webp",
  },
];

const profileNavItems = [
  { label: "个人介绍", value: "profile" },
  { label: "作品集", value: "portfolio" },
];

const projects = [
  {
    title: "AIGC 平面设计落地",
    period: "2025.10 - 至今",
    image: "/assets/project-aigc.png",
    tags: ["AIGC", "设计体系", "效率优化"],
    summary: "建立 AI 辅助设计流程，优化设计师出图效率与品质稳定性。",
  },
  {
    title: "CRM 客户跟进界面 2.0",
    period: "2025.06 - 2025.12",
    image: "/assets/project-crm.png",
    tags: ["CRM", "UI Design", "交互逻辑"],
    summary: "基于销售反馈重构界面和操作路径，让客户跟进流程更清晰高效。",
  },
  {
    title: "商家端小程序设计",
    period: "2024.10 - 2025.12",
    image: "/assets/project-miniapp.png",
    tags: ["小程序", "客户管理", "移动端"],
    summary: "面向商家客户管理与跟进场景，完成交互制定和 UI 视觉设计。",
  },
  {
    title: "客户端小程序商城",
    period: "2024.07 - 2025.09",
    image: "/assets/project-shop.png",
    tags: ["商城", "会员中心", "活动运营"],
    summary: "整合活动、店铺、直播、订单与会员中心，构建客户端访问体验。",
  },
  {
    title: "正在整理中",
    period: "整理中",
    image: "/assets/project-system.png",
    placeholderTone: "system",
    tags: ["正在整理中"],
    summary: "项目内容正在整理中，后续将补充完整作品信息。",
  },
  {
    title: "正在整理中",
    period: "整理中",
    image: "/assets/project-event.png",
    placeholderTone: "event",
    tags: ["正在整理中"],
    summary: "项目内容正在整理中，后续将补充完整作品信息。",
  },
];

const memberCenterProject = {
  title: "小程序-会员中心制作",
  period: "2026.07",
  image: "/assets/member-center-cover.jpg",
  tags: ["小程序", "会员中心", "交互说明"],
  summary: "围绕会员中心页面制作交互辅助说明，梳理会员信息、权益展示、状态反馈与操作路径。",
  link: "/projects/member-center",
};

const figmaCrmProject = {
  title: "Figma优化CRM系统组件",
  period: "2026.07",
  image: "/assets/crm-figma-cover.png",
  tags: ["Figma", "CRM", "组件优化"],
  summary: "基于 Figma 对 CRM 系统组件进行结构梳理与视觉优化，沉淀可复用的界面组件与交互规范。",
  link: "/projects/crm-figma",
};

const axureCrmProject = {
  title: "Axure制作CRM系统2.0交互演示",
  period: "2024.10 - 2025.12",
  image: "/assets/axure-crm-cover.jpg",
  tags: ["Axure", "CRM", "交互演示"],
  summary: "嵌入 Axure 本地交互原型文件，展示 CRM 系统 2.0 的页面结构、流程跳转与操作反馈。",
  link: "/projects/axure-crm",
};

const exhibitionGuideProject = {
  title: "展会场地引导视觉设计",
  period: "2025.03 - 2026.07",
  image: "/assets/exhibition-guide-cover.jpg",
  cover3d: "/assets/exhibition-3d/exhibition_3d_viewer.html",
  tags: ["展会引导", "场地视觉", "3D预览"],
  summary: "围绕展会动线、楼层导视和场地优化，完成引导物料视觉设计，并嵌入三维场地模型做预览演示。",
  link: "/projects/exhibition-guide",
};

const anniversaryProject = {
  title: "10周年庆视觉设计",
  period: "2024.10 - 2024.12",
  image: "/assets/anniversary/anniversary-render.png",
  tags: ["周年庆", "活动视觉", "品牌物料"],
  summary: "围绕阳光家居十周年庆活动，完成主题视觉、纪念物料、现场桁架和周边延展设计。",
  link: "/projects/anniversary-visual",
};

const exhibitionProductImages = [
  { src: "/assets/exhibition-products/exhibition-product-01.jpg", title: "1楼-向左引导80x200cm-易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-02.jpg", title: "7楼-向上引导80x200cm-易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-03.jpg", title: "7楼-向上引导80x200cm-易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-04.jpg", title: "7楼-向右引导80x200cm-易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-05.jpg", title: "7楼-向左引导80x200cm-易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-06.jpg", title: "单页-正面" },
  { src: "/assets/exhibition-products/exhibition-product-07.jpg", title: "世贸户外灯箱画面" },
  { src: "/assets/exhibition-products/exhibition-product-08.jpg", title: "冠珠瓷砖2.9m" },
  { src: "/assets/exhibition-products/exhibition-product-09.jpg", title: "冠珠瓷砖4m" },
  { src: "/assets/exhibition-products/exhibition-product-10.jpg", title: "单页-反面" },
  { src: "/assets/exhibition-products/exhibition-product-11.jpg", title: "四面柱立面" },
  { src: "/assets/exhibition-products/exhibition-product-12.jpg", title: "地下车库-向上引导" },
  { src: "/assets/exhibition-products/exhibition-product-13.jpg", title: "地下车库-向右引导" },
  { src: "/assets/exhibition-products/exhibition-product-14.jpg", title: "地下车库-向左引导" },
  { src: "/assets/exhibition-products/exhibition-product-15.jpg", title: "地下车库电梯-向右引导" },
  { src: "/assets/exhibition-products/exhibition-product-16.jpg", title: "地下车库电梯-向左引导" },
  { src: "/assets/exhibition-products/exhibition-product-17.jpg", title: "大门引导易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-18.jpg", title: "就餐区易拉宝" },
  { src: "/assets/exhibition-products/exhibition-product-19.jpg", title: "福利展架" },
];

const anniversaryProductImages = [
  { src: "/assets/anniversary/anniversary-fridge-magnet.png", title: "十周年冰箱贴圆角成品" },
  { src: "/assets/anniversary/anniversary-baishan.jpg", title: "白山公社场景视觉" },
];

const displayedProjects = projects.map((project, index) => {
  if (index === 0) return memberCenterProject;
  if (index === 1) return figmaCrmProject;
  if (index === 2) return axureCrmProject;
  if (index === 3) return exhibitionGuideProject;
  if (index === 4) return anniversaryProject;
  return project;
});

const portfolioTiles = [
  ...projects,
  {
    title: "展会主视觉",
    period: "Brand Event",
    image: "/assets/project-event.png",
    tags: ["会展", "品牌", "物料"],
    summary: "线下活动主视觉与执行物料延展。",
  },
  {
    title: "营销主图系统",
    period: "Marketing",
    image: "/assets/project-aigc.png",
    tags: ["主图", "传播", "视觉"],
    summary: "面向运营转化的线上营销视觉。",
  },
  {
    title: "移动端界面探索",
    period: "Mobile UI",
    image: "/assets/project-miniapp.png",
    tags: ["移动端", "交互", "UI"],
    summary: "小程序与移动端页面信息架构。",
  },
  {
    title: "数据分析工作台",
    period: "Data",
    image: "/assets/project-crm.png",
    tags: ["数据", "系统", "效率"],
    summary: "自动化表格与系统分析页面。",
  },
  {
    title: "品牌系统延展",
    period: "Identity",
    image: "/assets/project-shop.png",
    tags: ["品牌", "页面", "运营"],
    summary: "品牌视觉在多业务场景中的落地。",
  },
  {
    title: "内部工具设计",
    period: "Tools",
    image: "/assets/project-system.png",
    tags: ["工具", "CRM", "流程"],
    summary: "面向内部团队的工具型界面设计。",
  },
];

const strengths = [
  {
    icon: Sparkles,
    title: "AIGC 落地能力",
    text: "关注 AI 在设计流程中的真实提效，能把工具能力转化为可复用的生产体系。",
  },
  {
    icon: PenTool,
    title: "品牌与视觉统筹",
    text: "覆盖线下展会主视觉、印刷物料、宣传图、活动海报与线上营销视觉。",
  },
  {
    icon: Workflow,
    title: "产品化设计思维",
    text: "参与 CRM、小程序、商城等业务系统，从交互逻辑到 UI 细节形成闭环。",
  },
  {
    icon: MonitorCog,
    title: "跨部门协作执行",
    text: "兼具综合管理经验，能统筹设计、视频剪辑、系统维护和运营支持。",
  },
  {
    icon: BrainCircuit,
    title: "数据驱动优化",
    text: "通过自动化表格、自有系统和 AI 分析能力提升数据统计与内勤效率。",
  },
  {
    icon: Layers3,
    title: "高压多任务交付",
    text: "适应展会、活动、运营与系统并行推进的节奏，保持稳定的落地质量。",
  },
];

const timeline = [
  {
    year: "2021 - 至今",
    company: "杭州圣赢信息科技有限公司",
    role: "综合部主管",
    detail: "统筹公司整体设计、视频剪辑、自有系统维护与 AIGC 设计体系探索。",
  },
  {
    year: "2017 - 2020",
    company: "浙江物联电子商务有限公司",
    role: "摄影美工",
    detail: "负责活动巨幅海报、仓库 VI、宣传册、banner、详情页与活动页。",
  },
  {
    year: "2016 - 2017",
    company: "企都网络 / 杭州缘度网络",
    role: "美工设计 / UI 美工",
    detail: "覆盖店铺装修、详情页、主图、微信推送与移动端界面设计。",
  },
];

const workExperience = [
  {
    year: "2021.03-2023.03",
    company: "杭州圣赢信息科技有限公司",
    role: "平面设计师",
    summary: "负责公司线下展会类主视觉、印刷物料的设计和落地执行，还有线上的营销类型的主图、宣传图设计。",
    points: ["主视觉设计", "展会设计", "活动营销页设计"],
  },
  {
    year: "2015.04 - 2015.08",
    company: "浙大网新",
    role: "功能测试",
    summary: "参与东芝 Win10 项目测试工作，负责系统功能测试，建立对产品流程、功能逻辑和问题反馈机制的早期理解。",
    points: ["系统功能测试", "问题反馈", "产品流程理解"],
  },
  {
    year: "2016.03 - 2016.07",
    company: "杭州缘度网络有限公司",
    role: "UI 美工",
    summary: "负责活动商品设计、微信推广素材及移动端界面设计，覆盖活动运营视觉、社交传播物料和基础移动端页面表达。",
    points: ["移动端界面", "微信推广素材", "活动商品设计"],
  },
  {
    year: "2016.08 - 2017.02",
    company: "企都网络管理咨询有限公司",
    role: "美工设计",
    summary: "负责电商店铺装修、商品详情页、主图及首页视觉设计，形成电商页面结构、商品卖点表达和运营视觉落地能力。",
    points: ["店铺装修", "商品详情页", "主图 / 首页视觉"],
  },
  {
    year: "2017.03 - 2020.07",
    company: "浙江物联电子商务有限公司",
    role: "摄影美工",
    summary: "负责活动海报、VI 设计、宣传册和合作方案排版，同时承担网站新品拍摄、Banner、详情页及活动页面设计，支撑线上运营与品牌传播。",
    points: ["活动海报", "VI / 宣传册", "新品拍摄 / Banner"],
  },
  {
    year: "2023.03-2026.06",
    company: "杭州圣赢信息科技有限公司",
    role: "综合部主管",
    summary: "负责公司整体视觉设计管理，包括展会主视觉、宣传物料和线上营销素材；统筹设计团队工作，优化视觉内容生产流程；推动自有 CRM 系统开发与维护，参与交互逻辑、UI 设计及功能优化；应用 AIGC 技术提升设计效率，并负责业务内勤支持、数据优化及展会成本控制。",
    points: ["设计团队统筹", "CRM 系统维护", "AIGC 流程优化", "展会成本控制"],
  },
];

function HeroVideo({ activeVideo }) {
  if (activeVideo.preview) {
    return (
      <img
        key={activeVideo.preview}
        className="hero-video hero-background-image"
        src={activeVideo.preview}
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
      />
    );
  }

  return (
    <video
      key={activeVideo.src}
      className="hero-video"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
    >
      <source src={activeVideo.src} type="video/mp4" />
    </video>
  );
}

function ProjectPdfPage() {
  return (
    <main className="project-detail-page">
      <nav className="project-detail-nav shell">
        <a className="brand" href="/#top" aria-label="返回首页">
          <span>LY</span>
          <strong>刘欧阳</strong>
        </a>
        <div className="project-detail-actions">
          <a href="/#projects">返回项目</a>
          <a href="/assets/member-center.pdf" target="_blank" rel="noreferrer">
            打开 PDF <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="project-detail-hero shell">
        <p className="eyebrow">Mini Program Case</p>
        <h1>小程序-会员中心制作</h1>
        <p>
          会员中心交互辅助说明文件，展示页面结构、状态反馈、操作路径与制作说明。
        </p>
        <div className="tags">
          <span>小程序</span>
          <span>会员中心</span>
          <span>交互说明</span>
        </div>
      </section>

      <section className="pdf-viewer shell" aria-label="小程序会员中心 PDF 展示">
        <iframe title="小程序-会员中心-交互辅助说明文件" src="/assets/member-center.pdf#toolbar=1&navpanes=0" />
      </section>
    </main>
  );
}

function ProjectFigmaPage() {
  const figmaUrl = "https://www.figma.com/design/k8PkeBmIRwxKbndgCvy8G3/Untitled?node-id=0-1&t=FA4wc1BZ3FyrjQVn-1";
  const figmaEmbedUrl = `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(figmaUrl)}`;

  return (
    <main className="project-detail-page">
      <nav className="project-detail-nav shell">
        <a className="brand" href="/#top" aria-label="返回首页">
          <span>LY</span>
          <strong>刘欧阳</strong>
        </a>
        <div className="project-detail-actions">
          <a href="/#projects">返回项目</a>
          <a href={figmaUrl} target="_blank" rel="noreferrer">
            打开分享链接 <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="project-detail-hero shell">
        <p className="eyebrow">Figma Case</p>
        <h1>Figma优化CRM系统组件</h1>
        <p>
          在当前页面中以只读方式展示 Figma 分享稿，用于查看 CRM 系统组件优化、界面结构和视觉规范。
        </p>
        <div className="tags">
          <span>Figma</span>
          <span>CRM</span>
          <span>只读预览</span>
        </div>
      </section>

      <section className="figma-viewer shell" aria-label="Figma CRM 系统组件只读展示">
        <iframe
          title="Figma优化CRM系统组件"
          src={figmaEmbedUrl}
          allowFullScreen
        />
      </section>
    </main>
  );
}

function ProjectAxurePage() {
  return (
    <main className="project-detail-page">
      <nav className="project-detail-nav shell">
        <a className="brand" href="/#top" aria-label="返回首页">
          <span>LY</span>
          <strong>刘欧阳</strong>
        </a>
        <div className="project-detail-actions">
          <a href="/#projects">返回项目</a>
          <a href="/assets/axure-crm/index.html" target="_blank" rel="noreferrer">
            打开演示 <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="project-detail-hero shell">
        <p className="eyebrow">Axure Prototype</p>
        <h1>Axure制作CRM系统2.0交互演示</h1>
        <p>
          将 Axure 本地原型文件嵌入当前作品集页面，展示 CRM 系统 2.0 的界面结构、页面跳转、状态反馈与交互路径。
        </p>
        <div className="tags">
          <span>Axure</span>
          <span>CRM</span>
          <span>交互演示</span>
        </div>
      </section>

      <section className="axure-viewer shell" aria-label="Axure CRM 系统 2.0 交互演示">
        <iframe
          title="Axure制作CRM系统2.0交互演示"
          src="/assets/axure-crm/index.html"
        />
      </section>
    </main>
  );
}

function ProjectExhibitionGuidePage() {
  return (
    <main className="project-detail-page">
      <nav className="project-detail-nav shell">
        <a className="brand" href="/#top" aria-label="返回首页">
          <span>LY</span>
          <strong>刘欧阳</strong>
        </a>
        <div className="project-detail-actions">
          <a href="/#projects">返回项目</a>
          <a href="/assets/exhibition-guide/场地优化说明.docx" target="_blank" rel="noreferrer">
            打开说明文档 <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      <section className="project-detail-hero shell">
        <p className="eyebrow">Exhibition Wayfinding</p>
        <h1 className="exhibition-guide-title">展会场地引导视觉设计</h1>
        <p>
          围绕展会现场动线、楼层导视、场地优化与物料落地，整合引导画面和三维展位模型，在当前页面中完成可交互预览。
        </p>
        <div className="tags">
          <span>展会引导</span>
          <span>场地视觉</span>
          <span>3D 预览</span>
        </div>
      </section>

      <section className="exhibition-doc-layout shell" aria-label="场地优化说明内容排版">
        <div className="exhibition-case-intro">
          <div>
            <h2>从现场调研到三维场地预览</h2>
          </div>
        </div>

        <div className="exhibition-process-grid">
          <article>
            <span>01</span>
            <h3>实地调研</h3>
            <p>现场拍摄路线、楼层、停车场、电梯与入口信息，整理地图、照片和视频素材。</p>
          </article>
          <article>
            <span>02</span>
            <h3>平面图标注</h3>
            <p>基于实地调研信息完成场地平面图标注，明确入口、安全出口、消防栓、警铃与展位尺寸。</p>
          </article>
          <article>
            <span>03</span>
            <h3>三维展示</h3>
            <p>根据平面图生成三维展位展示文件，用于快速理解现场空间、动线与展位布局关系。</p>
          </article>
        </div>

        <div className="exhibition-media-grid">
          <figure className="exhibition-media-card is-plan">
            <img src="/assets/exhibition-guide/doc-image-2.jpeg" alt="展会场地平面图标注" />
            <figcaption>
              <span>平面标注</span>
              展会场地尺寸、入口、安全出口与展位分布信息。
            </figcaption>
          </figure>
          <figure className="exhibition-media-card">
            <img src="/assets/exhibition-guide/doc-image-1.png" alt="实地调研素材整理" />
            <figcaption>
              <span>调研素材</span>
              路线图片、场地照片、视频素材与导视画面归档。
            </figcaption>
          </figure>
        </div>

      </section>

      <section className="exhibition-preview-title shell">
        <h2>三维场地预览演示</h2>
      </section>

      <section className="exhibition-viewer shell" aria-label="展会场地三维预览演示">
        <iframe
          title="展会场地引导视觉设计三维预览"
          src="/assets/exhibition-3d/exhibition_3d_viewer.html"
        />
      </section>

      <section className="exhibition-products shell" aria-label="展会引导成品文件展示">
        <div className="exhibition-products-heading">
          <h2>成品文件展示</h2>
        </div>
        <div className="exhibition-products-grid">
          {exhibitionProductImages.map((item) => (
            <figure className="exhibition-product-card" key={item.src}>
              <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}

function ProjectAnniversaryVisualPage() {
  return (
    <main className="project-detail-page">
      <nav className="project-detail-nav shell">
        <a className="brand" href="/#top" aria-label="返回首页">
          <span>LY</span>
          <strong>刘欧阳</strong>
        </a>
        <div className="project-detail-actions">
          <a href="/#projects">返回项目</a>
        </div>
      </nav>

      <section className="project-detail-hero shell">
        <p className="eyebrow">Anniversary Visual Design</p>
        <h1 className="exhibition-guide-title">10周年庆视觉设计</h1>
        <div className="tags">
          <span>周年庆视觉</span>
          <span>活动物料</span>
          <span>品牌延展</span>
        </div>
      </section>

      <section className="exhibition-doc-layout anniversary-doc-layout shell" aria-label="10周年庆视觉设计内容排版">
        <div className="exhibition-case-intro">
          <div>
            <h2>从活动主题到纪念物料落地</h2>
          </div>
        </div>

        <div className="exhibition-process-grid">
          <article>
            <span>01</span>
            <h3>主题视觉</h3>
            <p>围绕十周年庆活动识别，建立橙黄色主视觉氛围，强化庆典感与品牌识别。</p>
          </article>
          <article>
            <span>02</span>
            <h3>物料延展</h3>
            <p>将主视觉延展到冰箱贴、公仔钥匙扣、现场桁架和活动场景图等落地物料。</p>
          </article>
          <article>
            <span>03</span>
            <h3>渲染展示</h3>
            <p>通过三维渲染呈现纪念周边效果，辅助活动物料在制作前完成视觉确认。</p>
          </article>
        </div>

        <div className="exhibition-media-grid anniversary-media-grid">
          <figure className="exhibition-media-card">
            <img src="/assets/anniversary/anniversary-truss.jpg" alt="十周年主题桁架视觉" />
            <figcaption>
              <span>现场物料</span>
              十周年庆现场主题桁架画面，承载活动主视觉和品牌信息。
            </figcaption>
          </figure>
          <figure className="exhibition-media-card">
            <img src="/assets/anniversary/anniversary-render.png" alt="十周年公仔钥匙扣渲染图" />
            <figcaption>
              <span>渲染展示</span>
              十周年纪念公仔钥匙扣视觉渲染，用于展示活动周边质感。
            </figcaption>
          </figure>
        </div>

        <section className="anniversary-model-browser" aria-label="十周年公仔白模浏览">
          <figure className="anniversary-render-reference">
            <img src="/assets/anniversary/anniversary-render.png" alt="Anniversary keychain render" />
            <figcaption>
              <span>渲染展示</span>
              十周年纪念公仔钥匙扣视觉渲染，与白模模型进行比例对照。
            </figcaption>
          </figure>
          <Suspense fallback={<div className="obj-model-state">Loading model...</div>}>
            <ObjModelViewer src="/assets/anniversary/anniversary-white-model.obj" />
          </Suspense>
        </section>
      </section>

      <section className="exhibition-products anniversary-products shell" aria-label="10周年庆视觉冰箱贴设计">
        <div className="exhibition-products-heading">
          <h2>冰箱贴设计</h2>
        </div>
        <div className="exhibition-products-grid">
          {anniversaryProductImages.map((item) => (
            <figure className="exhibition-product-card" key={item.src}>
              <img src={item.src} alt={item.title} loading="lazy" decoding="async" />
              <figcaption>{item.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}

function PortfolioHome() {
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const workListRef = useRef(null);
  const workCardRefs = useRef([]);
  const portfolioDragRef = useRef(null);
  const [activeHeroVideo, setActiveHeroVideo] = useState(heroVideos[0]);
  const [activeProfilePanel, setActiveProfilePanel] = useState("profile");
  const [activeExperienceIndex, setActiveExperienceIndex] = useState(0);
  const [hoveredPortfolioIndex, setHoveredPortfolioIndex] = useState(null);
  const [activePortfolioItem, setActivePortfolioItem] = useState(null);
  const [portfolioView, setPortfolioView] = useState({ scale: 1, x: 0, y: 0, isDragging: false });
  const activeProfileNavIndex = profileNavItems.findIndex((item) => item.value === activeProfilePanel);
  const shengyingExperience = workExperience
    .filter((item) => item.company === "杭州圣赢信息科技有限公司")
    .sort((a, b) => b.year.localeCompare(a.year));
  const displayedWorkExperience = [
    {
      company: "杭州圣赢信息科技有限公司",
      entries: shengyingExperience,
    },
    ...workExperience
      .filter((item) => item.company !== "杭州圣赢信息科技有限公司")
      .slice()
      .reverse(),
  ];

  const regularPortfolioImages = portfolioImages.filter((item) => !isLongPortfolioItem(item));
  const longPortfolioImages = portfolioImages.filter(isLongPortfolioItem);

  const nextExperience = () => {
    setActiveExperienceIndex((index) => (index + 1) % timeline.length);
  };

  const prevExperience = () => {
    setActiveExperienceIndex((index) => (index - 1 + timeline.length) % timeline.length);
  };

  const scrollToWorkExperience = (index) => {
    const list = workListRef.current;
    const card = workCardRefs.current[index];

    if (!list || !card) return;

    const listRect = list.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();

    list.scrollTo({
      top: cardRect.top - listRect.top + list.scrollTop,
      behavior: "smooth",
    });
  };

  const resetPortfolioView = () => {
    portfolioDragRef.current = null;
    setPortfolioView({ scale: 1, x: 0, y: 0, isDragging: false });
  };

  const openPortfolioItem = (item, index) => {
    resetPortfolioView();
    setActivePortfolioItem({ ...item, index });
  };

  const closePortfolioItem = () => {
    resetPortfolioView();
    setActivePortfolioItem(null);
  };

  const handlePortfolioWheel = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const delta = -event.deltaY * 0.0014;

    setPortfolioView((view) => {
      const nextScale = Math.min(5, Math.max(0.45, view.scale + delta));
      if (Math.abs(nextScale - 1) < 0.03) {
        return { ...view, scale: 1, x: 0, y: 0 };
      }

      return { ...view, scale: nextScale };
    });
  };

  const handlePortfolioPointerDown = (event) => {
    if (event.button !== 0) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    portfolioDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      x: portfolioView.x,
      y: portfolioView.y,
    };
    setPortfolioView((view) => ({ ...view, isDragging: true }));
  };

  const handlePortfolioPointerMove = (event) => {
    const drag = portfolioDragRef.current;
    if (!drag) return;

    event.preventDefault();
    setPortfolioView((view) => ({
      ...view,
      x: drag.x + event.clientX - drag.startX,
      y: drag.y + event.clientY - drag.startY,
    }));
  };

  const stopPortfolioDrag = (event) => {
    const drag = portfolioDragRef.current;
    if (drag && event.currentTarget.hasPointerCapture(drag.pointerId)) {
      event.currentTarget.releasePointerCapture(drag.pointerId);
    }

    portfolioDragRef.current = null;
    setPortfolioView((view) => ({ ...view, isDragging: false }));
  };

  useEffect(() => {
    if (!activePortfolioItem) return undefined;

    const originalBodyOverflow = document.body.style.overflow;
    const originalDocumentOverflow = document.documentElement.style.overflow;
    const preventPageWheel = (event) => {
      event.preventDefault();
    };

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("wheel", preventPageWheel, { passive: false });

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalDocumentOverflow;
      window.removeEventListener("wheel", preventPageWheel);
    };
  }, [activePortfolioItem]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      gsap.set([".nav", ".hero-character-wrap"], {
        opacity: 0,
        y: 22,
      });
      gsap.set(".hero-preview-card", { opacity: 0 });

      if (reduceMotion) {
        gsap.set([".nav", ".hero-character-wrap", ".hero-preview-card"], {
          opacity: 1,
          y: 0,
        });
        return;
      }

      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      heroTl
        .to(".nav", { opacity: 1, y: 0, duration: 0.8 })
        .to(".hero-character-wrap", { opacity: 1, y: 0, duration: 0.9 }, "-=0.25")
        .to(".hero-preview-card", { opacity: 1, duration: 0.58, stagger: 0.08 }, "-=0.28");

      gsap.utils.toArray(".section").forEach((section) => {
        gsap.from(section.querySelectorAll(".section-heading, .profile-switch, .strength-card, .project-card"), {
          opacity: 0,
          y: 42,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!panelRef.current) return;
    gsap.fromTo(
      panelRef.current,
      { opacity: 0, y: 22, filter: "blur(8px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.48, ease: "power3.out" }
    );
  }, [activeProfilePanel]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closePortfolioItem();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="site-shell" ref={rootRef}>
      <nav className="nav shell">
        <a className="brand" href="#top" aria-label="回到首页">
          <span>LY</span>
          <strong>刘欧阳</strong>
        </a>
        <div className="nav-links" aria-label="主要导航">
          <a href="#profile">简介</a>
          <a href="#experience">经历</a>
          <a href="#projects">项目</a>
          <a href="#strengths">优势</a>
          <a href="#contact">联系</a>
        </div>
        <a className="nav-action" href="#contact">
          联系我 <ArrowUpRight size={18} />
        </a>
      </nav>

      <section className="hero" id="top">
        <HeroVideo activeVideo={activeHeroVideo} />
        <div className="hero-shade" />

        <div className="hero-character-stage shell">
          <div className="hero-character-wrap" aria-label="作品集标题">
            <GlitchText speed={1.25} enableShadows className="hero-character-title">
              作品集
            </GlitchText>
          </div>
        </div>

        <div className="hero-preview-zone">
          <div className="hero-preview-grid shell" aria-label="首页背景视频预览">
            {heroVideos.map((video, index) => (
              <button
                className={`hero-preview-card ${
                  video.id === activeHeroVideo.id ? "is-active" : ""
                }`}
                type="button"
                key={video.id}
                onClick={() => setActiveHeroVideo(video)}
                aria-pressed={video.id === activeHeroVideo.id}
                style={{ "--card-index": index }}
              >
                {video.preview ? (
                  <img
                    className="hero-preview-image"
                    src={video.preview}
                    alt={`${video.title} preview`}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                ) : (
                  <video src={video.src} autoPlay muted loop playsInline preload="metadata" />
                )}
                <span>{video.number}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="profile section shell" id="profile">
        <div className="profile-switch" aria-label="内容切换">
          <GooeyNav
            items={profileNavItems}
            activeIndex={Math.max(activeProfileNavIndex, 0)}
            particleCount={18}
            particleDistances={[86, 9]}
            particleR={96}
            animationTime={620}
            colors={[1, 2, 3, 1, 4, 2, 3, 1]}
            onChange={(item) => {
              setActiveProfilePanel(item.value);
              if (item.value === "portfolio") {
                setHoveredPortfolioIndex(null);
                closePortfolioItem();
              }
            }}
          />
        </div>

        {activeProfilePanel === "profile" ? (
          <div className="profile-panel-content" ref={panelRef}>
            <div className="profile-hero-card">
              <div className="profile-hero-copy">
                <p className="profile-kicker">刘欧阳-全链路平面设计师</p>
                <h2>
                  你好，
                  <br />
                  面试官
                </h2>
                <p className="profile-intro">
                  我拥有多年设计经验，覆盖平面视觉、品牌物料、会展活动、CRM 与小程序界面设计。
                  近年重点探索 AIGC 设计流程落地，能够把视觉表达、业务系统和项目管理串联成稳定的交付闭环。
                </p>
                <div className="profile-strength-list" aria-label="个人优势">
                  <span>3 年管理经验</span>
                  <span>品牌与会展视觉</span>
                  <span>AIGC 设计体系</span>
                  <span>UI / 小程序 / CRM</span>
                </div>
                <div className="profile-stat-strip">
                  {stats.slice(0, 3).map((item) => (
                    <div key={item.label}>
                      <strong>{item.value}</strong>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <aside className="profile-id-card" aria-label="刘欧阳个人信息">
                <div className="profile-image-frame">
                  <span className="profile-floating-pill profile-floating-pill-left">3年管理经验</span>
                  <span className="profile-floating-pill profile-floating-pill-right">全链路设计</span>
                  <img className="profile-photo" src="/assets/profile-photo.png" alt="刘欧阳个人照片" />
                </div>
                <div className="profile-contact-card">
                  <p>Visual / AI / Brand Designer</p>
                  <h3>刘欧阳</h3>
                  <div className="profile-contact-list">
                    <span>
                      <MapPin size={18} /> 杭州
                    </span>
                    <span>
                      <Phone size={18} /> 153****8791
                    </span>
                    <span>
                      <Mail size={18} /> 892971938@qq.com
                    </span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        ) : (
          <div className="portfolio-panel" ref={panelRef}>
            <div className="section-heading portfolio-heading">
              <p className="eyebrow">Portfolio</p>
              <span>{portfolioImages.length} Pieces</span>
              <h2>作品集</h2>
            </div>
            <div className="portfolio-masonry" aria-label="Portfolio masonry gallery">
              {regularPortfolioImages.map((item, index) => (
                <button
                  className="portfolio-note"
                  type="button"
                  key={`${item.src}-${index}`}
                  onClick={() => openPortfolioItem(item, index)}
                >
                  <img src={item.thumb ?? item.src} alt={`${item.title} 作品图片`} loading="lazy" decoding="async" />
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{item.title}</strong>
                </button>
              ))}
            </div>
            {longPortfolioImages.length ? (
              <div className="portfolio-masonry portfolio-masonry-long" aria-label="Long portfolio pages">
                {longPortfolioImages.map((item, longIndex) => {
                  const index = regularPortfolioImages.length + longIndex;

                  return (
                    <button
                      className="portfolio-note portfolio-note-long"
                      type="button"
                      key={`${item.src}-${index}`}
                      onClick={() => openPortfolioItem(item, index)}
                    >
                      <img src={item.thumb ?? item.src} alt={`${item.title} 浣滃搧鍥剧墖`} loading="lazy" decoding="async" />
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{item.title}</strong>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        )}
      </section>

      {activePortfolioItem ? (
        <div className="portfolio-lightbox" role="dialog" aria-modal="true" aria-label="作品大图预览">
          <button
            className="portfolio-lightbox-backdrop"
            type="button"
            aria-label="关闭预览"
            onClick={closePortfolioItem}
          />
          <figure className="portfolio-lightbox-card">
            <button
              className="portfolio-lightbox-close"
              type="button"
              aria-label="关闭预览"
              onClick={closePortfolioItem}
            >
              ×
            </button>
            <div
              className={`portfolio-lightbox-stage ${portfolioView.isDragging ? "is-dragging" : ""}`}
              onWheel={handlePortfolioWheel}
              onPointerDown={handlePortfolioPointerDown}
              onPointerMove={handlePortfolioPointerMove}
              onPointerUp={stopPortfolioDrag}
              onPointerCancel={stopPortfolioDrag}
              onPointerLeave={stopPortfolioDrag}
            >
              <img
                src={activePortfolioItem.src}
                alt={`${activePortfolioItem.title} 作品大图`}
                draggable="false"
                decoding="async"
                style={{
                  transform: `translate3d(${portfolioView.x}px, ${portfolioView.y}px, 0) scale(${portfolioView.scale})`,
                }}
              />
            </div>
            <figcaption>
              <span>{String(activePortfolioItem.index + 1).padStart(2, "0")}</span>
              <strong>{activePortfolioItem.title}</strong>
            </figcaption>
          </figure>
        </div>
      ) : null}

      <section className="work-history section" id="experience">
        <div className="work-history-grid shell">
          <aside className="work-history-rail" aria-label="公司时间线">
            <h2>工作经历</h2>
            <div className="company-timeline">
              {displayedWorkExperience.map((item, index) => (
                <div className="company-step" key={item.company}>
                  <button type="button" className="company-step-button" onClick={() => scrollToWorkExperience(index)}>
                    <span>{String(displayedWorkExperience.length - index).padStart(2, "0")}</span>
                    <div>
                      <strong>{item.company}</strong>
                      <em>{item.entries ? `${item.entries.at(-1).year} / ${item.entries[0].year}` : item.year}</em>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </aside>

          <div className="work-history-list" aria-label="对应公司工作内容" ref={workListRef}>
            {displayedWorkExperience.map((item, index) => (
              <article
                className={`work-history-card ${index === 0 ? "is-current is-stacked" : ""}`}
                key={item.company}
                ref={(element) => {
                  workCardRefs.current[index] = element;
                }}
              >
                {item.entries ? (
                  <>
                    <div className="work-card-meta work-card-meta-stack">
                      {item.entries.map((entry) => (
                        <div className="work-meta-segment" key={entry.year}>
                          <span>{entry.year}</span>
                          <strong>{entry.role}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="work-card-main work-card-main-stack">
                      {item.entries.map((entry) => (
                        <div className="work-role-block" key={entry.role}>
                          <h3>{entry.company}</h3>
                          <p>{entry.summary}</p>
                          <div className="work-card-tags">
                            {entry.points.map((point) => (
                              <span key={point}>{point}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="work-card-meta">
                      <span>{item.year}</span>
                      <strong>{item.role}</strong>
                    </div>
                    <div className="work-card-main">
                      <h3>{item.company}</h3>
                      <p>{item.summary}</p>
                      <div className="work-card-tags">
                        {item.points.map((point) => (
                          <span key={point}>{point}</span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="shell">
          <div className="section-heading projects-heading">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2>精选项目</h2>
            </div>
            <p>
              先用视觉化项目卡片承载结构，后续可直接替换为真实作品截图、视频或动效。
            </p>
          </div>
          <div className="project-grid">
            {displayedProjects.map((project) => {
              const ProjectCard = project.link ? "a" : "article";

              return (
              <ProjectCard
                className={`project-card ${project.link ? "is-clickable" : ""}`}
                href={project.link}
                key={project.title}
              >
                {project.cover3d ? (
                  <div className="project-card-media project-card-model" aria-label={`${project.title} 三维预览封面`}>
                    <iframe
                      title={`${project.title} 三维预览`}
                      src={project.cover3d}
                      loading="lazy"
                    />
                  </div>
                ) : project.placeholderTone ? (
                  <div
                    className={`project-card-media project-card-placeholder is-${project.placeholderTone}`}
                    aria-label={`${project.title} 占位封面`}
                  >
                    <div className="placeholder-window" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <div className="placeholder-art">
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                  </div>
                ) : (
                  <img className="project-card-media" src={project.image} alt={`${project.title} 项目视觉`} />
                )}
                <div className="project-info">
                  <div>
                    <span>{project.period}</span>
                    <h3>{project.title}</h3>
                  </div>
                  <p>{project.summary}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {project.link ? (
                    <span className="project-link">
                      查看项目 <ArrowUpRight size={16} />
                    </span>
                  ) : null}
                </div>
              </ProjectCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="strengths section shell" id="strengths">
        <div className="section-heading">
          <p className="eyebrow">Capabilities</p>
          <h2>个人优势</h2>
        </div>
        <div className="strength-grid">
          {strengths.map(({ icon: Icon, title, text }) => (
            <article className="strength-card" key={title}>
              <div className="icon-box">
                <Icon size={24} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-end" id="contact">
        <div className="contact-inner shell">
          <p className="eyebrow">Contact</p>
          <h2>让我们把下一组视觉和系统体验，做得更有效。</h2>
          <div className="contact-actions">
            <a href="#contact" aria-label="电话已脱敏">
              <Phone size={18} /> 153****8791
            </a>
            <a href="#contact" aria-label="邮箱">
              <Mail size={18} /> 892971938@qq.com
            </a>
          </div>
          <div className="closing-line">
            <BriefcaseBusiness size={18} />
            <span>开放方向：视觉设计 / AI 设计 / 品牌设计 / CRM 与小程序体验设计</span>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
  const isMemberCenterPage = window.location.pathname === "/projects/member-center";
  const isCrmFigmaPage = window.location.pathname === "/projects/crm-figma";
  const isAxureCrmPage = window.location.pathname === "/projects/axure-crm";
  const isExhibitionGuidePage = window.location.pathname === "/projects/exhibition-guide";
  const isAnniversaryVisualPage = window.location.pathname === "/projects/anniversary-visual";

  if (isMemberCenterPage) return <ProjectPdfPage />;
  if (isCrmFigmaPage) return <ProjectFigmaPage />;
  if (isAxureCrmPage) return <ProjectAxurePage />;
  if (isExhibitionGuidePage) return <ProjectExhibitionGuidePage />;
  if (isAnniversaryVisualPage) return <ProjectAnniversaryVisualPage />;
  return <PortfolioHome />;
}

export default App;
