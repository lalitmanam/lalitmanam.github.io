---
layout: academic
permalink: /
title: Home
author_profile: false
redirect_from:
  - /home/
  - /home.html
  - /about/
  - /aboutme/
  - /about.html
  - /aboutme.html
---
<section class="intro" aria-labelledby="intro-name">
  <div class="intro-copy">
    <h1 id="intro-name">Lalit Manam</h1>
    <p class="role">Postdoctoral Researcher</p>
    <p class="affiliation"><a href="https://merl.com/people/manam">Mitsubishi Electric Research Laboratories (MERL)</a></p>
    <p>My research is in 3D computer vision, with a particular focus on multi-view geometry, structure-from-motion (SfM), and simultaneous localization and mapping (SLAM). I am interested in understanding the geometric properties that govern the recoverability and reliability of 3D reconstruction and leveraging these properties to develop accurate and computationally efficient algorithms.</p>
    <p>I received my PhD in <a href="https://ee.iisc.ac.in/">Electrical Engineering</a> from the <a href="https://iisc.ac.in/">Indian Institute of Science (IISc)</a> in March 2025, under the supervision of <a href="https://ee.iisc.ac.in/~venu/">Prof. Venu Madhav Govindu</a>. My doctoral research was supported by a Prime Minister’s Research Fellowship (PMRF). I received the 2025 IUPRAI Doctoral Dissertation Award for my PhD thesis, <em>Global Methods for Camera Motion Estimation</em>.</p>
    <!-- <a href="https://www.pmrf.in/">Prime Minister’s Research Fellowship (PMRF)</a> -->
    <!-- <a class="award-link" href="https://cvit.iiit.ac.in/iuprai/dissertation.html">2025 IUPRAI Doctoral Dissertation Award</a> --> 
    <div class="profile-links">
      <a href="#contact">Email</a>
      <a href="{{ site.author.googlescholar }}">Google Scholar</a>
      <a href="{{ '/cv/' | relative_url }}">CV</a>
    </div>
  </div>
  <figure class="portrait"><img src="{{ '/images/Lalit_Manam-dp.png' | relative_url }}" alt="Lalit Manam" width="300" height="347"></figure>
</section>

<section class="section" aria-labelledby="research-heading">
  <h2 id="research-heading">Research</h2>
  <div class="theme-grid">
    {% for theme in site.data.research_themes %}
      <article class="theme-preview">
        <a class="theme-figure" href="{{ '/research/' | relative_url }}#{{ theme.id }}" tabindex="-1" aria-hidden="true">
          <img loading="lazy" src="{{ theme.image | relative_url }}" alt="" style="--image-size: {{ theme.homepage_image_size | default: '100%' }};">
        </a>
        <h3><a href="{{ '/research/' | relative_url }}#{{ theme.id }}">{{ theme.title }}</a></h3>
        <p>{{ theme.summary }}</p>
        <div class="venue-list" aria-label="Related publications">
          {% for key in theme.publications %}
            {% assign paper = site.publications | where: "publication_key", key | first %}
            {% if paper %}<a href="{{ paper.url | relative_url }}">{{ paper.venue_short }} {{ paper.year }}</a>{% endif %}
          {% endfor %}
        </div>
      </article>
    {% endfor %}
  </div>
  <a class="section-link" href="{{ '/research/' | relative_url }}">More about my research →</a>
</section>

<section class="section" aria-labelledby="selected-heading">
  <h2 id="selected-heading">Selected Publications</h2>
  {% assign selected = site.publications | where: "selected", true | sort: "selected_order" %}
  <div class="publication-list">
    {% for paper in selected %}
      {% include academic-publication.html paper=paper show_description=true short_venue=true %}
    {% endfor %}
  </div>
  <a class="section-link" href="{{ '/publications/' | relative_url }}">View all publications →</a>
</section>

<section class="section" aria-labelledby="news-heading">
  <h2 id="news-heading">Recent News</h2>
  {% include academic-news.html limit=6 %}
  <a class="section-link" href="{{ '/news/' | relative_url }}">Older news →</a>
</section>

<section id="contact" class="section contact-section">
  <h2>Contact</h2>
  <dl class="contact-list">
    <dt>Work</dt><dd>manam[at]merl.com</dd>
    <dt>Personal</dt><dd>lalitmanam[at]gmail.com</dd>
  </dl>
</section>
