# 喝水提醒 / Water Reminder

喝水提醒 0.1.0 是 Windows x86-64 的 Fly Island 外部插件。它通过插件 API v1 发布通知，默认每 45 分钟提醒一次。可以把间隔设为 1–1440 分钟，也可以自定义轮换文案。插件运行在独立进程中。

1. 解压 [独立插件包](water-reminder-0.1.0-windows-x86_64.zip)，保持 `fly-island-plugin.json` 和 `water-reminder.exe` 在同一目录。
2. 在支持外部插件开发者模式的 Fly Island 中，打开「设置 → 插件 → 开发者」，启用开发者模式，把解压目录的绝对路径填入「本地插件目录」，点击「加载」。
3. 在「已安装」中启用「喝水提醒」。打开插件设置，把间隔设为 1 分钟即可试用。每行一条文案，最多 20 条，每条最多 160 字。留空保存可恢复默认文案。

公开发行的 Fly Island 3.4.3 使用插件市场白名单，加载此包需要启用外部插件的开发构建。岛上的图标、动画和横幅显示时长由宿主的通知界面控制，具体表现取决于宿主版本和通知设置。[启用外部插件](../../docs/plugins/quickstart.md#2-仅本地启用宿主--enable-the-host-locally)

## English

Water Reminder 0.1.0 is a Windows x86-64 plugin that runs in a separate process and publishes notifications through Fly Island Plugin API v1. It prompts every 45 minutes by default, with a configurable 1–1440-minute interval and rotating messages.

1. Extract the [plugin package](water-reminder-0.1.0-windows-x86_64.zip) and keep `fly-island-plugin.json` next to `water-reminder.exe`.
2. In a build that supports external plugin development, go to Settings → Plugins → Developer. Enable Developer mode, enter the absolute extraction path under Local plugin folder, and select Load.
3. Enable Water Reminder under Installed. Open its settings and choose a one-minute interval to try it. Enter one message per line, up to 20 messages of 160 characters each. Save an empty list to restore the defaults.

The public Fly Island 3.4.3 release uses a plugin market allowlist. Loading this package requires a development build with external plugins enabled. The icon, animation, and banner duration depend on the host version and notification settings. [Enable external plugins](../../docs/plugins/quickstart.md#2-仅本地启用宿主--enable-the-host-locally)
