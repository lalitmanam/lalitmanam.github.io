---
layout: academic
title: Research
permalink: /research/
author_profile: false
---
<div class="page-intro">
  <h1>Research</h1>
  <p>My research in 3D computer vision is broadly organized into three directions: recoverability and conditioning, estimation and optimization, and large-scale 3D reconstruction. The common goal across these directions is to understand the underlying geometry of reconstruction problems and utilize it to develop reliable and computationally efficient methods.</p>
</div>
{% for theme in site.data.research_themes %}
<section class="section research-section" id="{{ theme.id }}">
  <h2>{{ theme.title }}</h2>
  <div class="research-detail">
    <div>
      <p>{{ theme.description }}</p>
      <h3 class="related-title">Related publications</h3>
      <ul class="related-publications">
      {% for key in theme.publications %}
        {% assign paper = site.publications | where: "publication_key", key | first %}
        {% if paper %}<li><a href="{{ paper.url | relative_url }}">{{ paper.title }}</a> <span class="related-venue">{{ paper.venue_short }} {{ paper.year }}{% if paper.distinction %} · {{ paper.distinction }}{% endif %}</span></li>{% endif %}
      {% endfor %}
      </ul>
    </div>
    <figure class="research-figure">
      <img loading="lazy" src="{{ theme.image | relative_url }}" alt="{{ theme.image_alt }}">
      <figcaption>{{ theme.image_caption }}</figcaption>
    </figure>
  </div>
</section>
{% endfor %}
