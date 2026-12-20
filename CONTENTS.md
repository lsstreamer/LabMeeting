# 各期内容简介

持续记录本仓库的论文分享与项目汇报，按日期从新到旧排列。新增一期或调整既有报告时，更新对应条目及首页入口。

[使用方法与写作规范](README.md) · [网页首页](index.html) · [本目录的网页版本](CONTENTS.html)

## 2026.12.20 · 用多层三维高斯设计可动画的风格化角色

**论文分享，共 26 页，约 16 分钟。**

*Designing Animatable Stylized Characters with Multi-Layer 3D Gaussians*，Wenqing Wang、Clara Fernandez、Yang Zhang、Abdelaziz Djelouah，SIGGRAPH Asia 2026 Conference Papers。

从一张正面设定图出发，画师希望骑士能转身行走，还能单独调细面甲的线条。报告比较手工建模、图像生成三维模型和视频生成的局限，归纳从二维原画制作三维动画角色的四个难点，包括有限视角下的重建、运动中的外观一致性、随视角和光源变化的描边与阴影，以及各层效果的独立编辑。

- 第一阶段从原画和粗网格出发，在三维三角面上演示位置绑定、局部坐标系和尺度补偿。沿法线布置七层高斯后，先用图 2 串起两轮拟合。第一轮用原画对齐形状和颜色，再用拟合好的网格引导视频生成，第二轮加入生成帧继续优化。随后说明联合优化的参数和损失。
- 第二阶段先分解基础四层的底色和外三层的一处笔触，对比整体换画风与训练附加纹理。以犬首的铅笔笔触为例，说明外三层的可训练属性、固定项及重建损失和两项不透明度正则。随后用论文图 3 说明两个网络的分工，演示视角如何影响描边、遮挡如何影响高斯的渲染颜色。
- 回到小熊转身、骑士面甲和三角龙花纹，讨论实际效果与画师反馈。最后比较八个视角的误差，总结三项创新与方法局限。

[打开演示稿](2026_12_20_Multi_Layer_3D_Gaussians/index.html) · [本期操作说明](2026_12_20_Multi_Layer_3D_Gaussians/README.html) · [16 分钟讲稿与备查资料](2026_12_20_Multi_Layer_3D_Gaussians/讲稿.html)

[论文](https://doi.org/10.1145/3829340.3842267) · [作者项目页](https://studios.disneyresearch.com/2026/11/16/designing-animatable-stylized-characters-with-multi-layer-3d-gaussians/) · [官方演示视频](https://www.youtube.com/watch?v=dSgcz4myuUI) · [素材来源](2026_12_20_Multi_Layer_3D_Gaussians/assets/SOURCES.json)

## 2026.11.10 · 用视频生成先验引导逆渲染优化

**类型：论文分享。** 当前 16 页，约 15 分钟。

论文：*Video Numerical Continuation for Differentiable Inverse Rendering*，Haolin Lu、Ishit Mehta、Haodong Li、Yu Fu、Tzu-Mao Li、Ravi Ramamoorthi，SIGGRAPH Asia 2026 Conference Track。

报告讨论如何用首尾帧条件生成视频，将中间帧作为逐步变化的图像目标，帮助可微逆渲染避开坏的局部解。

- 核心方法：可微渲染中的待求参数、视频数值延拓、参考帧调度；对照介绍 PRDPT 与 RGBXY，并解释不同方法的损失地形。
- 代表实验：单参数及 6D 位姿、多物体摆放、真实照片与反射观测；粗糙度和光源优化；网格恢复、多视图与几何–材质联合优化。
- 局限与讨论：生成路径和多视图不一致、零梯度平台、与 PRDPT / RGBXY 的组合、模型随机性与生成成本，以及多初值搜索和 ShaderNPR 项目的联系。
- 展示资料：论文原图与表格、House / Dragon 作者视频、可放大的补充实验，以及逐页讲稿。

[打开演示稿](2026_11_10_Video_Numerical_Continuation/index.html) · [本期操作说明](2026_11_10_Video_Numerical_Continuation/README.html) · [15 分钟讲稿与备查资料](2026_11_10_Video_Numerical_Continuation/讲稿.html)

[论文](https://ishit.github.io/static/papers/haolin_siga26.pdf) · [作者项目页](https://ishit.github.io/vnc/index.html) · [补充材料](https://suikasibyl.github.io/files/vnc/supplementary.pdf) · [作者代码](https://github.com/SuikaSibyl/vnc)

目录：`2026_11_10_Video_Numerical_Continuation/`。素材来源记录：`assets/SOURCES.json`。

## 2026.10.24 · 参考图驱动的 Shader 与控制贴图生成

**类型：中期报告。** 当前 22 页，建议约 20 分钟。汇报人：林思睿。

项目：ShaderNPR。输入已有三维模型及风格参考图，通过可微渲染拟合着色参数与控制贴图，输出可编辑的 Shader、参数配置和贴图。

- 方法主线：参考图预处理与相机对齐、部件分区、分阶段灯光和明暗拟合，以及描边、法线、高光与控制贴图优化。
- 结果展示：以 Avatar03 串联完整流程，并用 Avatar01–06、ice、lion 展示多模型结果；配有阶段对比、转台与旋转光照视频，并说明导出产物。
- 讨论内容：当前方法的局限、统一定量评价、多视图与可验证三维风格等后续方向。
- 展示资料：本地保存的项目结果与来源记录、22 页讲稿、完整汇报预览。

[打开中期报告](2026_10_24_Reference_Driven_Shader_and_Control_Maps/index.html) · [本期操作说明](2026_10_24_Reference_Driven_Shader_and_Control_Maps/README.html) · [讲稿](2026_10_24_Reference_Driven_Shader_and_Control_Maps/讲稿.html) · [完整汇报预览](2026_10_24_Reference_Driven_Shader_and_Control_Maps/完整汇报预览.jpg)

目录：`2026_10_24_Reference_Driven_Shader_and_Control_Maps/`。素材与结果记录：`assets/sources.json`、`assets/result_snapshot.json`。

## 长期更新方式

新增报告时，在相应日期位置增加一条记录，并同步更新网页首页。保留历史记录；修改既有报告时，就地更新该条目的内容和页数。

每条记录包括日期、概括主题、报告类型、页数与建议时长、一段内容简介、主要讲解重点、演示稿和资料入口，以及实际使用的论文或项目来源。只有已经存在的资料才添加链接。

通用启动方式和写作要求放在 `README.md`，各期的详细操作和讲稿放在日期目录。更新本文件后，运行 `python3 serve.py --build-docs` 同步生成可离线打开的 `CONTENTS.html`。
