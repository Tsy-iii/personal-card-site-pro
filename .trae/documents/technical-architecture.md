## 1. 架构设计
本项目采用纯前端静态站点架构，通过 React 组件化组织页面内容，使用 Canvas 与 CSS 动效构建沉浸式品牌体验，最终可部署到 Vercel、Netlify、GitHub Pages 或任意静态托管服务。

```mermaid
flowchart TD
  A["浏览器"] --> B["Vite 静态资源"]
  B --> C["React 单页应用"]
  C --> D["页面组件层"]
  D --> E["Hero / About / Timeline / Skills / Contact"]
  C --> F["动效系统"]
  F --> G["Canvas 粒子背景"]
  F --> H["Scroll Reveal / Parallax / Counter / Hover Tilt"]
  C --> I["样式系统"]
  I --> J["CSS Variables / Responsive Layout / Reduced Motion"]
  C --> K["外部图片生成服务"]
```

## 2. 技术描述
- 前端：React 18 + TypeScript + Vite
- 样式：原生 CSS Modules 思路的全局 CSS，使用 CSS Variables、Grid、Clamp、Container-aware spacing
- 动效：requestAnimationFrame Canvas 粒子、IntersectionObserver 滚动触发、CSS transform/opacity、轻量自定义 hooks
- 后端：无
- 数据库：无
- 外部服务：仅使用指定的 `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image` 生成 Hero 插画图片

## 3. 路由定义
| 路由 | 用途 |
|---|---|
| `/` | 个人品牌单页官网，包含 Hero、About、Skills、Contact 等全部内容 |

## 4. API 定义
本项目无自建后端 API。页面中的联系方式使用 `mailto:306888470@qq.com`。

头像插画资源通过图片 URL 直接引用：

```ts
type GeneratedImageUrl = `https://copilot-cn.bytedance.net/api/ide/v1/text_to_image?prompt=${string}&image_size=portrait_4_3`;
```

## 5. 前端模块设计
| 模块 | 职责 |
|---|---|
| `App.tsx` | 页面结构、文案数据、主组件组合 |
| `ParticleField.tsx` | Canvas 科技粒子背景，含性能自适应与 reduced motion 支持 |
| `hooks/useInView.ts` | 基于 IntersectionObserver 的滚动触发 reveal |
| `hooks/useCounter.ts` | 数字计数器动画 |
| `styles.css` | 全局视觉系统、响应式、动效、可访问性 |

## 6. 性能策略
- 粒子数量按视口宽度控制，移动端降低密度。
- 动画使用 transform 与 opacity，减少重排。
- 不引入大型 3D 渲染库，使用 CSS 3D 和 Canvas 达成视觉层次，降低首屏负担。
- 关键内容直接随 HTML/JS 首屏渲染，图片异步加载并保留视觉容器。
- 对 `prefers-reduced-motion: reduce` 用户停用或弱化动画。

## 7. 部署说明
开发环境：

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
npm run preview
```

静态部署时，将 `dist/` 目录上传到托管平台即可。
