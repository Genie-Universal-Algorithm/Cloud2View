# Cloud2View

**Cloud2View: Enhancing Point Cloud Renderings with Image Generative Priors**

Yupeng Fan<sup>1,2</sup>, Shuxiang Xie<sup>2</sup>, Zhaosheng Wang<sup>2</sup>, Wei Shan<sup>2</sup>, Maoqing Yao<sup>2</sup>

<sup>1</sup> University of Pennsylvania &nbsp;·&nbsp; <sup>2</sup> AGIBOT Innovation (Shanghai) Technology Co., Ltd.

Project page: <https://genie-universal-algorithm.github.io/Cloud2View/>

## Abstract

We present Cloud2View, a framework that uses a pretrained image generative model to turn dense point clouds from feed-forward reconstruction into faithful and temporally stable novel views. The point cloud provides a raw rendering to initialize refinement. It also aligns content from captured images and from the previous output to the target camera, helping preserve appearance across successive views. On ScanNet++, Cloud2View improves fidelity to the captured scene relative to the evaluated video models, with comparable visual quality and motion smoothness. With the camera held fixed, average fidelity remains nearly unchanged after the first feedback iteration.

## Contents

The project page is a self-contained static site served from `docs/` through GitHub Pages. Everything it needs (page, fonts, images, videos, paper and supplement PDFs, scripts) is included, with no external dependencies. Open `docs/index.html` directly, or serve the folder over HTTP:

```sh
python -m http.server 8765 --directory docs
```

## Citation

```bibtex
@misc{fan2026cloud2view,
  title  = {Cloud2View: Enhancing Point Cloud Renderings with Image Generative Priors},
  author = {Fan, Yupeng and Xie, Shuxiang and Wang, Zhaosheng and Shan, Wei and Yao, Maoqing},
  year   = {2026},
  note   = {Project page: https://genie-universal-algorithm.github.io/Cloud2View/}
}
```

Update the entry once the paper is published.

## Licence

The paper, supplement and project page are provided for research and reference. Third-party assets keep their own terms.
