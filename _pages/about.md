---
permalink: /
title: ""
excerpt: "Daxiang Liu，深圳大学计算机科学与技术硕士研究生，研究方向包括多模态学习、多模态大模型与生成式人工智能，同时关注医学图像处理。"
author_profile: true
classes:
  - reference-homepage
main_class: reference-home-main
custom_css:
  - /assets/css/homepage.css
custom_js:
  - /assets/js/homepage-language.js
redirect_from:
  - /about/
  - /about.html
---

<span class="anchor" id="about-me"></span>

<h1 class="reference-home-title">Hi, I am Daxiang Liu.</h1>

<div class="language-switcher" id="research-language-switcher">
  <div class="language-tabs" role="tablist" aria-label="Research introduction language selector">
    <button class="lang-tab active" type="button" data-lang="en" role="tab" aria-selected="true">English</button>
    <button class="lang-tab" type="button" data-lang="zh" role="tab" aria-selected="false">中文</button>
  </div>

  <div class="lang-panel active" data-lang-panel="en" role="tabpanel">
    <div class="research-intro">
      <p>Welcome to my homepage! I am currently a master's student in Computer Science and Technology at <a href="https://www.szu.edu.cn/" target="_blank" rel="noopener noreferrer">Shenzhen University</a>. I received my bachelor's degree in Software Engineering from Harbin University of Science and Technology. My research interests mainly focus on <strong>multimodal learning, large multimodal models, and generative artificial intelligence</strong>, with additional interests in medical image processing.</p>
    </div>
  </div>

  <div class="lang-panel" data-lang-panel="zh" role="tabpanel">
    <div class="research-intro">
      <p>欢迎来到我的主页！我目前在<a href="https://www.szu.edu.cn/" target="_blank" rel="noopener noreferrer">深圳大学</a>计算机科学与技术专业攻读硕士学位，本科毕业于哈尔滨理工大学软件工程专业。我的研究兴趣主要聚焦于<strong>多模态学习、多模态大模型与生成式人工智能</strong>，同时关注医学图像处理。</p>
    </div>
  </div>
</div>

{% comment %}
Project showcase temporarily hidden; restore when project pages are ready.
<div class="open-science-note">
  <div class="i18n-en"><p>I value reproducible and open research. Representative project pages and available code repositories are listed below; feedback and discussion are always welcome.</p></div>
  <div class="i18n-zh"><p>我重视可复现、开放的研究。下方整理了代表性项目主页与已公开的代码仓库，欢迎交流与反馈。</p></div>
</div>

<div class="opensource-section" id="featured-projects">
  <div class="section-kicker"><span class="i18n-en-inline">💻 Featured Projects</span><span class="i18n-zh-inline">💻 代表项目</span></div>
  <div class="opensource-title"><span class="i18n-en-inline">Research Projects</span><span class="i18n-zh-inline">研究项目</span></div>
  <p class="opensource-subtitle i18n-en">Representative projects in CAD / 3D intelligence and medical image analysis.</p>
  <p class="opensource-subtitle i18n-zh">CAD / 3D 智能与医学图像分析方向的代表性项目。</p>

  <div class="opensource-grid">
    <article class="opensource-card floating-card">
      <div class="project-logo project-logo--cad" aria-hidden="true"><span>Text</span><b>→</b><span>CAD</span></div>
      <div class="opensource-card-title">Text-to-CAD Retrieval</div>
      <div class="opensource-card-meta"><span class="i18n-en-inline">arXiv 2026 · Cross-modal Retrieval</span><span class="i18n-zh-inline">arXiv 2026 · 跨模态检索</span></div>
      <div class="opensource-card-links">
        <a href="https://arxiv.org/abs/2605.05572" target="_blank" rel="noopener noreferrer"><span class="i18n-en-inline">Paper</span><span class="i18n-zh-inline">论文</span></a>
        <a href="{{ '/publication/text-to-cad-retrieval/' | relative_url }}"><span class="i18n-en-inline">Project</span><span class="i18n-zh-inline">项目</span></a>
      </div>
    </article>

    <article class="opensource-card floating-card">
      <img src="{{ '/assets/projects/medstrucgen/framework.png' | relative_url }}" alt="MedStrucGen-ML framework" loading="lazy">
      <div class="opensource-card-title">MedStrucGen-ML</div>
      <div class="opensource-card-meta"><span class="i18n-en-inline">Medical AI · Structured Reporting</span><span class="i18n-zh-inline">医学影像 · 结构化报告</span></div>
      <div class="opensource-card-links">
        <a href="{{ '/publication/medstrucgen-ml/' | relative_url }}"><span class="i18n-en-inline">Project</span><span class="i18n-zh-inline">项目</span></a>
        <a href="https://github.com/daxiangliu/MedStrucGen-ML" target="_blank" rel="noopener noreferrer"><span class="i18n-en-inline">Code</span><span class="i18n-zh-inline">代码</span></a>
      </div>
    </article>
  </div>
</div>

{% endcomment %}

<div class="news-section" id="news">
  <div class="section-kicker"><span class="i18n-en-inline">🔥 Updates</span><span class="i18n-zh-inline">🔥 最新动态</span></div>
  <div class="news-title"><span class="i18n-en-inline">News</span><span class="i18n-zh-inline">新闻动态</span></div>
  <div class="news-grid">
    <div class="news-card">
      <div class="news-date">2026.12</div>
      <div class="news-text i18n-en">Our paper <strong>UMP-CAD</strong>, “Uncertainty-Aware Multimodal Probabilistic Modeling for Text-to-CAD Retrieval,” has been accepted by <strong>AAAI</strong>!</div>
      <div class="news-text i18n-zh">我们的论文 <strong>UMP-CAD</strong>（面向文本到 CAD 检索的不确定性感知多模态概率建模）已被 <strong>AAAI</strong> 录用！</div>
    </div>
{% comment %}
Earlier paper announcements temporarily hidden.

    <div class="news-card">
      <div class="news-date">2026.05</div>
      <div class="news-text i18n-en"><strong>Text-to-CAD Retrieval: a Strong Baseline</strong> is now available as an arXiv preprint.</div>
      <div class="news-text i18n-zh"><strong>Text-to-CAD Retrieval: a Strong Baseline</strong> 已公开为 arXiv 预印本。</div>
    </div>
    <div class="news-card">
      <div class="news-date">2026.04</div>
      <div class="news-text i18n-en">The project page and code repository for <strong>MedStrucGen-ML</strong> are now public.</div>
      <div class="news-text i18n-zh"><strong>MedStrucGen-ML</strong> 项目页与代码仓库已公开。</div>
    </div>
{% endcomment %}
  </div>
</div>

<h1 class="reference-section-title"><span class="i18n-en-inline">📝 Publications</span><span class="i18n-zh-inline">📝 论文</span></h1>
<div class="paper-note"><span class="i18n-en-inline">Accepted conference paper.</span><span class="i18n-zh-inline">已录用的会议论文。</span></div>

<div id="publications-wrapper">
  <h2 class="publication-group-title"><span class="i18n-en-inline">Conference Publications</span><span class="i18n-zh-inline">会议论文</span></h2>

  <article class="paper-box floating-card">
    <div class="paper-box-image">
      <div>
        <div class="badge">AAAI 2027 · Accepted</div>
        <img src="{{ '/assets/projects/ump-cad/figures/framework.webp' | relative_url }}" alt="UMP-CAD framework: Gaussian uncertainty modeling, reliability-guided fusion, and adaptive alignment" loading="lazy">
      </div>
    </div>
    <div class="paper-box-text">
      <p><strong>Uncertainty-Aware Multimodal Probabilistic Modeling for Text-to-CAD Retrieval</strong></p>
      <p class="paper-authors">Xiaoling Luo, <span class="author-self">Daxiang Liu</span>, Chengliang Liu, Honghu Pan<sup>*</sup></p>
      <p class="paper-authors"><span class="i18n-en-inline">Accepted by AAAI 2027 · <sup>*</sup> Corresponding author</span><span class="i18n-zh-inline">AAAI 2027 录用 · <sup>*</sup> 通讯作者</span></p>
      <div class="badge-container"><span class="inner-tag-badge">UMP-CAD</span><span class="inner-tag-badge">Multimodal Learning</span><span class="inner-tag-badge">Text-to-CAD Retrieval</span><span class="inner-tag-badge">Uncertainty Modeling</span></div>
      <div class="paper-link-container">
        <button class="paper-link-btn paper-link-btn--pending" type="button" disabled aria-disabled="true" title="论文待公开 / Paper coming soon"><svg class="paper-link-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10z"/><path d="M13 3v7h7M8 14h8m-8 3h5"/></svg><span class="i18n-en-inline">Paper (Coming soon)</span><span class="i18n-zh-inline">论文（待公开）</span></button>
        <a class="paper-link-btn" href="https://github.com/daxiangliu/UMP-CAD" target="_blank" rel="noopener noreferrer" aria-label="UMP-CAD GitHub repository"><svg class="paper-link-icon paper-link-icon--github" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.558 21.923c.563.104.769-.244.769-.542 0-.267-.01-.975-.015-1.913-3.129.68-3.79-1.508-3.79-1.508-.512-1.3-1.25-1.646-1.25-1.646-1.023-.7.077-.686.077-.686 1.13.08 1.725 1.16 1.725 1.16 1.005 1.722 2.638 1.225 3.28.937.102-.728.393-1.225.715-1.507-2.498-.284-5.124-1.25-5.124-5.56 0-1.228.439-2.232 1.16-3.018-.116-.285-.503-1.43.11-2.98 0 0 .945-.303 3.094 1.153A10.78 10.78 0 0 1 12 6.185c.956.005 1.919.129 2.817.378 2.148-1.456 3.091-1.153 3.091-1.153.615 1.55.228 2.695.112 2.98.723.786 1.159 1.79 1.159 3.018 0 4.32-2.63 5.273-5.135 5.552.404.35.764 1.041.764 2.099 0 1.516-.014 2.739-.014 3.111 0 .3.203.651.774.54A11.25 11.25 0 0 0 12 .75Z"/></svg><span class="i18n-en-inline">Code</span><span class="i18n-zh-inline">代码</span></a>
        <a class="paper-link-btn" href="https://huggingface.co/daxiangliu/UMP-CAD" target="_blank" rel="noopener noreferrer" aria-label="UMP-CAD model weights on Hugging Face"><span class="paper-link-emoji" aria-hidden="true">🤗</span><span>Hugging Face</span></a>
        {% comment %}
        Add a Paper button pointing to the official AAAI paper page when its URL is available.
        {% endcomment %}
        <a class="paper-link-btn" href="{{ '/ump-cad/' | relative_url }}"><svg class="paper-link-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01M8 13h8m-8 3h5"/></svg><span class="i18n-en-inline">Project</span><span class="i18n-zh-inline">项目</span></a>
      </div>
    </div>
  </article>

{% comment %}
Earlier publications temporarily hidden; keep their source for later restoration.
  <article class="paper-box floating-card">
    <div class="paper-box-image">
      <div>
        <div class="badge">arXiv 2026</div>
        <div class="paper-placeholder paper-placeholder--cad" aria-hidden="true"><span>Text</span><b>→</b><span>CAD</span></div>
      </div>
    </div>
    <div class="paper-box-text">
      <p><strong>Text-to-CAD Retrieval: a Strong Baseline</strong></p>
      <p class="paper-authors">Honghu Pan, Zibo Du, <span class="author-self">Daxiang Liu</span>, Chengliang Liu, Xiaoling Luo</p>
      <div class="badge-container"><span class="inner-tag-badge">Cross-modal Retrieval</span><span class="inner-tag-badge">CAD / 3D</span></div>
      <div class="paper-link-container">
        <a class="paper-link-btn" href="https://arxiv.org/abs/2605.05572" target="_blank" rel="noopener noreferrer"><span class="i18n-en-inline">Paper</span><span class="i18n-zh-inline">论文</span></a>
        <a class="paper-link-btn" href="{{ '/publication/text-to-cad-retrieval/' | relative_url }}"><span class="i18n-en-inline">Project</span><span class="i18n-zh-inline">项目</span></a>
      </div>
    </div>
  </article>

  <article class="paper-box floating-card">
    <div class="paper-box-image">
      <div>
        <div class="badge"><span class="i18n-en-inline">Under Review</span><span class="i18n-zh-inline">在投</span></div>
        <img src="{{ '/assets/projects/medstrucgen/framework.png' | relative_url }}" alt="MedStrucGen-ML method framework" loading="lazy">
      </div>
    </div>
    <div class="paper-box-text">
      <p><strong>Structured Radiology Report Generation for Temporomandibular Disorders via Anatomy-Aware Multi-Label Classification</strong></p>
      <p class="paper-authors"><span class="author-self">Daxiang Liu</span> et al.</p>
      <div class="badge-container"><span class="inner-tag-badge">Medical AI</span><span class="inner-tag-badge">Structured Reporting</span></div>
      <div class="paper-link-container">
        <a class="paper-link-btn" href="{{ '/publication/medstrucgen-ml/' | relative_url }}"><span class="i18n-en-inline">Project</span><span class="i18n-zh-inline">项目</span></a>
        <a class="paper-link-btn" href="https://github.com/daxiangliu/MedStrucGen-ML" target="_blank" rel="noopener noreferrer"><span class="i18n-en-inline">Code</span><span class="i18n-zh-inline">代码</span></a>
      </div>
    </div>
  </article>
{% endcomment %}
</div>

<h1 class="reference-section-title"><span class="i18n-en-inline">🎖 Honors and Awards</span><span class="i18n-zh-inline">🎖 荣誉与奖项</span></h1>
<ul class="reference-list i18n-en-list-wrap">
  <li>First Prize, Northeast China Mathematical Modeling Competition, 2024.</li>
  <li>Meritorious Winner, Mathematical Contest in Modeling, 2024.</li>
  <li>Silver Award, Baidu Star Programming Competition, Heilongjiang Division, 2023.</li>
</ul>
<ul class="reference-list i18n-zh-list-wrap">
  <li>2024.07：东北三省数学建模竞赛一等奖</li>
  <li>2024.05：美国大学生数学建模竞赛一等奖</li>
  <li>2023.09：第 19 届百度之星程序设计大赛黑龙江赛区银奖</li>
</ul>

<h1 class="reference-section-title"><span class="i18n-en-inline">📖 Education</span><span class="i18n-zh-inline">📖 教育经历</span></h1>
<ul class="reference-list i18n-en-list-wrap">
  <li><em>2025.09 – present</em>, M.S. in Computer Science and Technology, Shenzhen University.</li>
  <li><em>2021.09 – 2025.06</em>, B.E. in Software Engineering, Harbin University of Science and Technology.</li>
</ul>
<ul class="reference-list i18n-zh-list-wrap">
  <li><em>2025.09 – 至今</em>，深圳大学，计算机科学与技术，硕士研究生。</li>
  <li><em>2021.09 – 2025.06</em>，哈尔滨理工大学，软件工程，工学学士。</li>
</ul>
