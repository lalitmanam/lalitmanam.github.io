---
title: "Leveraging Camera Triplets for Efficient and Accurate Structure-from-Motion"
collection: publications
permalink: /publications/2024-06-08-camtripsfm-cvpr2024
excerpt: 'Accepted as poster.'
date: 2024-06-08
venue: 'IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)'
year: '2024'
authors: 'Lalit Manam, Venu Madhav Govindu'
projectpage: 'https://ee.iisc.ac.in/cvlab/research/camtripsfm/'
paperurl: 'https://ee.iisc.ac.in/cvlab/research/camtripsfm/cam_triplets_sfm.pdf'
code: 'https://ee.iisc.ac.in/cvlab/research/camtripsfm/camtripsfm.zip'
layout: academic-publication
author_profile: false
publication_key: camtripsfm-cvpr-2024
bibtex_key: manam2024camtripsfm
venue_short: CVPR
publication_type: inproceedings
bibtex_authors: 'Manam, Lalit and Govindu, Venu Madhav'
bibtex_venue: 'Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition'
pages: '4959--4968'
doi: '10.1109/CVPR52733.2024.00474'
thumbnail: /images/research/camera-triplets.png
---

In Structure-from-Motion (SfM), the underlying viewgraphs of unordered image collections generally have a highly redundant set of edges that can be sparsified for efficiency without significant loss of reconstruction quality. Often, there are also false edges due to incorrect image retrieval and repeated structures (symmetries) that give rise to ghosting and superimposed reconstruction artifacts. We present a unified method to simultaneously sparsify the viewgraph and remove false edges. We propose a scoring mechanism based on camera triplets that identifies edge redundancy as well as false edges. Our edge selection is formulated as an optimization problem which can be provably solved using a simple thresholding scheme. This results in a highly efficient algorithm which can be incorporated as a pre-processing step into any SfM pipeline, making it practically usable. We demonstrate the utility of our method on generic and ambiguous datasets that cover the range of small, medium and large-scale datasets, all with different statistical properties. Sparsification of generic datasets using our method significantly reduces reconstruction time while maintaining the accuracy of the reconstructions as well as removing ghosting artifacts. For ambiguous datasets, our method removes false edges, thereby avoiding incorrect superimposed reconstructions.
