# 喝水提醒 / Water Reminder

喝水提醒 0.1.0 是 Windows x86-64 的 Fly Island 外部插件。它通过插件 API v1 发布通知，默认每 45 分钟提醒一次。可以把间隔设为 1–1440 分钟，也可以自定义轮换文案。插件运行在独立进程中。

1. 下载 [独立插件包](water-reminder-0.1.0-windows-x86_64.zip)。
2. 在支持本地导入的 Fly Island 中，打开「设置 → 插件 → 导入 ZIP」，选择下载的文件。
3. 在「已安装」中启用「喝水提醒」。点「打开设置」，把间隔设为 1 分钟即可试用。

作者为 [baiyu0111](https://github.com/baiyu0111)。带作者字段的包需要本仓库支持 ZIP 导入的主程序。岛上的图标、动画和横幅显示时长由宿主的通知界面控制。

## English

Water Reminder 0.1.0 is a Windows x86-64 plugin that runs in a separate process and publishes notifications through Fly Island Plugin API v1. It prompts every 45 minutes by default, with a configurable 1–1440-minute interval and rotating messages.

1. Download the [standalone plugin package](water-reminder-0.1.0-windows-x86_64.zip).
2. In a build that supports local plugin import, go to Settings → Plugins → Import ZIP and select the downloaded file.
3. Enable Water Reminder under Installed. Select Open settings and choose a one-minute interval to try it.

Developed by [baiyu0111](https://github.com/baiyu0111). The package with author metadata requires the build from this repository that supports ZIP import. The host controls the notification icon, animation, and banner duration.
