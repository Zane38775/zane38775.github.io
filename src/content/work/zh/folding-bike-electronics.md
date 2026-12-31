---
slug: folding-bike-electronics
index: "04"
title: "折叠车电子装备系统架构"
category: "嵌入式系统 · BLE · iOS"
question: "如何在不陷入生态围墙、不丢失数据的前提下串联整套骑行电子装备？"
summary: "面向自装 451 折叠车的模块化 BLE 骑行电子系统架构：以双角色 ESP32-S3 码表为中枢，采用标准 0x1818 功率协议、硬件无关 C11 固件核心与无损 Apple HealthKit 同步 iOS 应用。"
role: "独立系统架构与嵌入式 / iOS 开发者"
stage: "架构规格、C11 宿主单测核心与 iOS MVP"
date: "2026"
lastVerified: "2026 年 12 月"
evidenceType: "C11 核心单测与 iOS MVP 已完成 · 实板点亮与路测待验证"
diagramType: "bike"
diagramCaption: "图 02 — 双角色 BLE 骑行架构：结合标准 0x1818 功率协议、硬件无关 C11 固件核心与无损 iOS HealthKit 同步。"
openQuestion: "在强阳光户外与 BLE 双角色并发负载下，ESP32-S3 驱动三色 BWR 墨水屏的局部刷新速度与残影控制能否达到实用标准？"
emailSubject: "关于折叠车电子装备架构的交流"
---

## 1. 问题定义与物理约束

- **使用者：** 骑行自装 451 轮组折叠车的骑手，希望拥有紧凑好用的码表、可联动的前后车灯、曲柄功率计，以及能够完整保留数据的 Apple Health 骑行同步链路。
- **触发时刻：** 商用骑行生态普遍将车灯和传感器锁在封闭协议中，经由第三方平台桥接写入 Apple Health 时常丢失功率、踏频或路线，同时大尺寸旗舰码表与常规曲柄功率计也难以适配折叠车的紧凑车把与短曲柄几何。
- **物理与工程约束：** 同步推进 4 个嵌入式硬件子系统与 1 个 iOS 应用极易陷入“等打板、等屏幕驱动、等防水封装”的串行阻塞；若不在架构初期把协议层与业务逻辑和具体芯片外设彻底解耦，后续联调成本会失控。
- **成功标准：** 在投入实板联调与长距离路测之前，先确立开放兼容的 BLE 拓扑，并优先跑通 **iOS 无损 HealthKit 写入链路** 与 **可脱离硬件独立单测的 C11 固件核心**。

## 2. 系统架构与核心工程权衡

整套装备以 ESP32-S3 码表作为 **BLE 双角色中枢**：对下以 BLE Central 角色同时连接前灯、后灯与功率计；对上以 BLE Peripheral 角色供 iPhone 同步应用连接并拉取骑行记录。

<!-- work-tradeoff-diagram:bike:zh -->

### 核心工程权衡

- **备选方案 — 全自定义私有无线协议 + 先焊板再写逻辑：** 早期单点联调看似更快，但会将自研设备彻底孤立于 Garmin / Apple Watch 等标准生态之外，且所有算法与状态机都被绑死在脆弱的飞线台架上，难以回归测试。
- **采用路径 — 标准 BLE GATT（`0x1818` Cycling Power、后灯可选 Varia 兼容服务）+ 纯 C11 硬件无关固件核心 + iOS MVP 先行：** 将五个子系统的核心逻辑（`bike_proto`、`computer_core`、`headlight_core`、`taillight_core`、`power_core`，无动态内存分配、由调用方注入毫秒 tick）抽离为纯 C11 组件，在桌面端即可通过宿主测试全量验证编解码、刹车检测、自动调光、温控与 GPX 导出；同时优先实现 SwiftUI iOS MVP，借助标准 `0x1818` 夹具验证完整 `HKWorkout`（功率、踏频、速度、GPS 路线）无损写入这一最大差异化。
- **接受的代价：** ESP32-S3 上运行 BLE 双角色并发连接，以及长期维持 C11 协议编解码器与 Swift 解析器逐字节一致，在进入真板与射频阶段后会带来更严格的集成测试约束。

### 个人职责边界

本手记记录个人自装折叠车 DIY 电子系统的拓扑架构、协议权衡、已通过宿主单测的 C11 固件核心与 iOS MVP 进展，不作为商业成品规格宣称。

## 3. 已验证产出与当前边界

### 本手记已验证的内容

- 完成码表、前灯、后灯、单边起步功率计与 BLE 整体拓扑的工程规格文档与 GATT 服务定义。
- 实现 5 个硬件无关 C11 固件核心组件（`bike_proto`、`computer_core`、`headlight_core`、`taillight_core`、`power_core`），在 `-Wall -Wextra -Werror` 下通过全套桌面宿主单元测试，覆盖 `0x1818` 编解码、踏频、环境光自调光、IMU 刹车检测、温控保护与轨迹记录。
- 完成 SwiftUI iOS 应用 MVP 源代码（`FoldingBikeCore` 与 iOS 适配层），包含确定性模拟骑行、标准 `0x1818` 解析、本地原子 JSON 存储及完整 `HKWorkout` HealthKit 写入逻辑与单元测试。

### 明确边界与待测事项

- **实板点亮与外设驱动待完成：** ESP-IDF / Zephyr 工程壳、双角色 BLE 协议栈实板并发稳定性以及底层驱动（HX711、MPU6050、GPS UART）尚待硬件联调。
- **高风险硬件项仍未实地验证：** 三色 BWR 墨水屏在真屏上的 LUT 与局部刷新表现、iPhone 真机 HealthKit 与 CoreBluetooth 现场验收，以及功率计应变片长期防水与户外路测标定均明确列为后续待验证里程碑。
