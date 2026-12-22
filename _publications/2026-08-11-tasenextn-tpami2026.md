---
title: "Sensitivity Analysis in Translation Averaging"
collection: publications
permalink: /publications/2026-08-11-tasenextn-tpami2026
date: 2026-08-11
venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence (TPAMI)'
year: '2026'
authors: 'Lalit Manam, Venu Madhav Govindu'
projectpage: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/'
paperurl: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/ta_node_sensitivity.pdf'
code: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/tanodesensitivity.zip'
layout: academic-publication
author_profile: false
publication_key: tanodesen-tpami-2026
bibtex_key: manam2026tanodesen
venue_short: TPAMI
publication_type: article
bibtex_authors: 'Manam, Lalit and Govindu, Venu Madhav'
bibtex_venue: 'IEEE Transactions on Pattern Analysis and Machine Intelligence'
volume: '48'
number: '11'
pages: '15400--15411'
doi: '10.1109/TPAMI.2026.3722795'
selected: true
selected_order: 1
summary: An analysis of the conditioning of translation averaging and methods for identifying geometric configurations that lead to unreliable estimates of camera translations.
thumbnail: /images/research/ta-sensitivity-extn.png
---
<!-- paperurl: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/ta_sensitivity.pdf'
bib: 'https://scholar.googleusercontent.com/scholar.bib?q=info:4HgGdDwKem0J:scholar.google.com/&output=citation&scisdr=ClG-4mYUEJvRycAzneA:AFWwaeYAAAAAZWs1heDQSFMpDJAKn8ZGEXcKooc&scisig=AFWwaeYAAAAAZWs1hcfDFdV62hU9kxKFJddsrkY&scisf=4&ct=citation&cd=-1&hl=en'
-->
<!-- poster: 'https://dbp1994.github.io/publications/files/ICASSP_ALS_2018_poster.pdf' -->
<!-- projectpage: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/' -->
<!-- code: 'https://github.com/RaghavSomani/CMTRF' -->

Translation averaging solves for absolute translations given a set of pairwise relative translation directions. Most of the existing literature focuses on robustness to outliers and studies the uniqueness of the solution. In this paper, we deal with a distinctly different problem of sensitivity in translation averaging under uncertainty in observed directions. We first analyze sensitivity in estimating the translation of a camera and extend it to all the cameras involved in the problem. Then, we define the conditioning of the translation averaging problem, which assesses the reliability of estimated translations based solely on the input directions. We provide a sufficient criterion to ensure that the problem is well-conditioned. Based on the criterion, we present an efficient algorithm to identify and remove combinations of directions which make the problem ill-conditioned. Applying our algorithm leads to improved conditioning of translation averaging, resulting in the reduction of absolute translation errors.

<!--
The paper has been accepted at [ICASSP 2018](https://ieeexplore.ieee.org/document/8461836){:target="_blank"}.

Abstract:

Relevant links:
1. [Paper](https://ieeexplore.ieee.org/document/8461836){:target="_blank"}
2. [Poster](https://dbp1994.github.io/publications/files/ICASSP_ALS_2018_poster.pdf){:target="_blank"}


<iframe width="560" height="315" src="https://www.youtube.com/embed/KyHUan_7YnQ" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
<figcaption>Oral presentation at WSDM'19</figcaption> -->
