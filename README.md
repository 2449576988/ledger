# 外卖配送台账 · 网页版

一个单文件的外卖配送小工具：按楼栋楼层排序宿舍号、按趟记收入、支持餐补、可导出 CSV。URL在右侧，可直接打开使用。
![](./屏幕截图%202026-12-02%20155716.png)


## 部署到 GitHub Pages（全程网页操作，不用装 git）

### 1. 建仓库
1. 登录 GitHub，右上角 `+` → **New repository**
2. Repository name 随便起个英文名，比如 `ledger`
3. 可见性选 **Public**（免费账号开启 Pages 需要公开仓库）
4. 勾上 **Add a README file**，点 **Create repository**

### 2. 上传文件
1. 进入仓库，点 **Add file** → **Upload files**
2. 把本文件夹里的这些一起拖进去：
   - `index.html`
   - `manifest.webmanifest`
   - `sw.js`
   - `assets` 文件夹（里面两个图标）
3. 底部点 **Commit changes**

> 注意：入口文件必须叫 `index.html`，否则打开域名会 404。

### 3. 开启 Pages
1. 仓库顶部 **Settings** → 左侧 **Pages**
2. Source 选 **Deploy from a branch**
3. Branch 选 `main`，目录选 `/ (root)`，点 **Save**
4. 等 1~2 分钟，刷新这个页面，顶部会出现访问地址：
   `https://你的用户名.github.io/ledger/`

### 4. 手机上装成 App
1. 手机浏览器打开上面的地址
2. 菜单里选「添加到主屏幕」/「安装应用」
3. 桌面出现图标，点开即用，断网也能用（有离线缓存）

## 说明
- 数据只存在各自设备的浏览器里（localStorage），电脑和手机不互通
- 想换新版本：把新的 `index.html` 覆盖上传，提交后等一两分钟生效
- 这个仓库是公开的，别人打开链接也能用，但看不到你的数据
