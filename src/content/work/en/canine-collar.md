---
slug: canine-collar
index: "01"
title: "Canine Stress & Behavior Collar"
category: "Embedded · Sensing · ML"
question: "Which motion signals deserve the owner’s attention?"
summary: "Final-year HKUST systems project designing a wearable 6-axis IMU collar and human-in-the-loop edge pipeline that filters raw motion into actionable alerts without causing alert fatigue."
role: "Final-year project — embedded hardware & software"
stage: "Completed prototype (HKUST FYP)"
date: "2025 – 2026"
lastVerified: "Dec 2026"
evidenceType: "Architecture & prototype notes · field test limits stated"
diagramType: "collar"
diagramCaption: "Fig. 02 — Motion capture to human-in-the-loop alert pipeline. Conceptual architecture from HKUST final-year prototype."
openQuestion: "Under continuous home wear across different dog sizes, what minimum sampling rate and radio duty cycle keep false alerts low without shortening battery life?"
emailSubject: "Question about Canine Stress & Behavior Collar"
---

## 1. Problem & Definition

- **User:** Dog owners who leave pets alone during the workday and want early awareness of sustained restlessness, abnormally low activity, or acute incidents.
- **Trigger moment:** Subtle behavioral shifts happen while no one is in the room, yet sending a push notification on every motion spike causes owners to mute the system within days.
- **Constraints:** Collar-mounted electronics must stay compact and lightweight enough for daily wear (prototyped around a 25 × 25 mm PCB) while keeping wireless power draw manageable.
- **Success criterion:** Surface only sustained trend changes or clear anomalies in a form an owner can review and confirm, rather than exposing raw accelerometer streams.

## 2. System Architecture & Key Trade-offs

The prototype pairs an **ESP32-S3** microcontroller with an **MPU6050 6-axis IMU** on a compact collar board. Rather than building an opaque black-box classifier that fires automatic alarms, the architecture separates continuous motion capture from an edge analyzer with a **human-in-the-loop** review layer.

<!-- work-tradeoff-diagram:collar -->

### Key engineering trade-off

- **Option considered — threshold alerts directly on raw IMU readings:** Simple to implement on-device and minimal bandwidth, but highly vulnerable to false positives from normal play, scratching, or collar slippage.
- **Chosen path — structured telemetry to an edge summarizer with owner feedback:** Streaming structured JSON windows over local Wi-Fi during prototype validation allowed faster iteration on feature windows and human-confirmed labeling before freezing an on-device model.
- **Cost accepted:** Higher active radio draw during Wi-Fi streaming compared with on-device event compression over BLE, making radio duty cycling and firmware-side pre-filtering the central engineering trade-off for long-term wear.

### Scope boundary

My responsibilities covered the embedded hardware integration (ESP32-S3, MPU6050, 25 × 25 mm prototype PCB bring-up) and the firmware-to-edge data pipeline used to summarize behavior states and surface anomalies.

## 3. Verified Output & Current Limits

### What is verified in this note

- Hardware prototype architecture integrating ESP32-S3, MPU6050 6-axis IMU, and compact board layout for collar mounting.
- End-to-end prototype pipeline streaming structured motion packets to an edge analyzer designed around human-in-the-loop anomaly review.

### Explicit boundaries & unverified items

- **No simulated waveforms presented as hardware telemetry:** Earlier portfolio demos used browser-generated cursor waveforms to illustrate the interface concept; those animations are excluded here because they do not represent real collar recordings.
- **Sampling, wireless mode, and battery life:** Target figures such as 50 Hz capture and 24-hour BLE runtime on a 250 mAh cell depend on final radio duty cycle, sleep states, and enclosure conditions; they are treated as design targets rather than independently archived field benchmarks.
- **Generalization limits:** Cross-breed false-positive rates and long-duration longitudinal validation with veterinary ground truth remain outside the scope of the undergraduate prototype.
