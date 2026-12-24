# IPTV Lite (ARM64)

基于 [akiralereal/iptv](https://github.com/akiralereal/iptv) 的轻量化 `linux/arm64` 构建，面向低内存嵌入式路由器/光猫（如 PonWrt / Nokia XG-040G-MD）：

- **已精简**：移除 `chromium`、`python3/yt-dlp`、`ffmpeg`，以及 iPanda 直播、广播、景观直播（含直播中国与各省台景观）、Xumo 官方直播、自选 YouTube 直播模块，大幅降低镜像体积与内存占用；
- **完整保留**：咪咕/央视频/地方台等纯 API 直播源、内置 EPG + 外部 XMLTV EPG 聚合、外部 M3U/TXT 订阅管理、台标匹配与 Web 管理后台。

## Docker Compose 部署示例

```yaml
services:
  iptv:
    image: ghcr.io/jqjoe/iptv-lite:latest
    container_name: iptv
    init: true
    ports:
      - "192.168.1.1:1905:1905"
    environment:
      - mport=1905
      - mrateType=4
      - mdataDir=/iptv/data
    volumes:
      - /mnt/sda1/iptv/data:/iptv/data
    restart: unless-stopped
```
