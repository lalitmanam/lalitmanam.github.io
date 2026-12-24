---
title: "Sensitivity in Translation Averaging"
collection: publications
permalink: /publications/2023-12-31-tasensitivity-neurips
excerpt: 'Accepted as poster.'
date: 2023-12-31
venue: 'Neural Information Processing Systems (NeurIPS)'
year: '2023'
authors: 'Lalit Manam, Venu Madhav Govindu'
projectpage: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/'
paperurl: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/ta_sensitivity.pdf'
code: 'https://ee.iisc.ac.in/cvlab/research/tasensitivity/tasensitivity.zip'
layout: academic-publication
author_profile: false
publication_key: tasensitivity-neurips-2023
bibtex_key: manam2023tasensitivity
venue_short: NeurIPS
publication_type: inproceedings
bibtex_authors: 'Manam, Lalit and Govindu, Venu Madhav'
bibtex_venue: 'Advances in Neural Information Processing Systems'
volume: '36'
pages: '62740--62763'
doi: '10.52202/075280-2741'
thumbnail: /images/research/ta-sensitivity.png
---

In 3D computer vision, translation averaging solves for absolute translations given a set of pairwise relative translation directions. While there has been much work on robustness to outliers and studies on the uniqueness of the solution, this paper deals with a distinctly different problem of sensitivity in translation averaging under uncertainty. We first analyze sensitivity in estimating scales corresponding to relative directions under small perturbations of the relative directions. Then, we formally define the conditioning of the translation averaging problem, which assesses the reliability of estimated translations based solely on the input directions. We give a sufficient criterion to ensure that the problem is well-conditioned. Subsequently, we provide an efficient algorithm to identify and remove combinations of directions which make the problem ill-conditioned while ensuring uniqueness of the solution. We demonstrate the utility of such analysis in global structure-from-motion pipelines for obtaining 3D reconstructions, which reveals the benefits of filtering the ill-conditioned set of directions in translation averaging in terms of reduced translation errors, a higher number of 3D points triangulated and faster convergence of bundle adjustment.
