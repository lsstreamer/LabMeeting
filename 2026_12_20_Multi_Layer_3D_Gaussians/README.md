# Multi-Layer 3D Gaussians 组会报告

2026.12.20　论文分享，共 26 页，约 16 分钟。

[打开演示稿](index.html) · [逐页讲稿与问答](讲稿.html) · [返回组会首页](../index.html)

## 演示操作

- 用方向键翻页，按 `F` 全屏，按 `M` 打开章节目录，按 `Esc` 关闭弹窗或退出全屏。
- 点击图片或表格查看完整原图。滚轮缩放，拖动平移，双击复位。
- [第 7 页](index.html#slide-7) 拖动三维场景旋转视角。拖动网格形变滑块，再切换“侧视”和“锁定朝向作对照”，观察高斯如何随局部坐标轴旋转。双击画面恢复视角，复位按钮同时恢复初始形变。
- [第 8 页](index.html#slide-8) 比较固定尺度和动态补偿。点击拉伸、压缩预设，或分别拖动底边和高度，观察切向覆盖与法向厚度。
- [第 10 页](index.html#slide-10) 依次点右侧三个步骤，沿图 2 从原画初拟合讲到深度引导的视频生成，再沿蓝色箭头讲加入生成帧后的再次拟合。点“查看消融对比”打开图 4。
- [第 11 页](index.html#slide-11) 说明网格与高斯各自更新的参数。[第 12 页](index.html#slide-12) 介绍第一阶段的总体损失，可打开表 1 查看网格消融。
- [第 13 页](index.html#slide-13) 依次选择“只看底色”“只看笔触”“底色与笔触”。对照七层截面和局部外观，观察一处笔触怎样利用外三层、保留基础四层的底色。
- [第 15 页](index.html#slide-15) 对照犬首的底色与笔触。[第 16 页](index.html#slide-16) 区分外三层的更新项、固定项，以及重建损失和两项不透明度正则。
- [第 17 页](index.html#slide-17) 放大图 3，说明描边与光照的网络输入及输出。
- [第 18 页](index.html#slide-18) 对照图 5 讲解描边训练、逐高斯激活和跨角色控制。点击表 2 查看训练视图数量的影响。
- [第 19 页](index.html#slide-19) 对照图 8 和公式，讲解光照网络的 13 维输入、两个输出系数及颜色合成。
- [第 20 页](index.html#slide-20) 对照四种效果的训练输入、更新项、冻结项和损失。
- [第 21 页](index.html#slide-21) 附官方视频外链。离线时可以直接用论文图 6 的动画帧讲解。
- [第 24 页](index.html#slide-24) 切换八个观察角度。 [第 25 页](index.html#slide-25) 总结三项创新。[第 26 页](index.html#slide-26) 讨论方法局限与失败案例。

## 离线打开

保留本期文件夹与同级的 `shared/` 文件夹，双击本期 `index.html` 即可。也可以从[网站首页](../index.html)进入。打印时开启背景图形，选择横向和无边距。其他操作见[通用说明](../README.html)。

## 论文与素材

Wenqing Wang, Clara Fernandez, Yang Zhang, Abdelaziz Djelouah. *Designing Animatable Stylized Characters with Multi-Layer 3D Gaussians*. SIGGRAPH Asia 2026 Conference Papers.

[出版页面](https://doi.org/10.1145/3829340.3842267) · [Disney Research Studios 项目页](https://studios.disneyresearch.com/2026/11/16/designing-animatable-stylized-characters-with-multi-layer-3d-gaussians/) · [作者演示视频](https://www.youtube.com/watch?v=dSgcz4myuUI) · [素材来源和裁剪范围](assets/SOURCES.json)

所用图片和表格 均来自论文。封面与部分内页放大了论文局部，点击可看整图。第 7、8、13 页包含方法示意。几何参数和笔触分布为示例值。第 24 页按表 3 原始精度计算差值。
