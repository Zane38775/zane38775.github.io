---
slug: folding-bike-electronics
index: "04"
title: "Folding-Bike Electronics Architecture"
category: "Embedded Systems · BLE · iOS"
question: "How do you link a custom cycling suite without a walled garden or data loss?"
summary: "Modular BLE cycling electronics architecture for a self-built 451 folding bike—combining a dual-role ESP32-S3 bike computer hub, standard 0x1818 cycling power protocol, hardware-independent C11 firmware cores, and a lossless iOS HealthKit sync app."
role: "Independent systems architect & embedded/iOS builder"
stage: "Architecture specs, host-tested C11 cores & iOS MVP"
date: "2026"
lastVerified: "Dec 2026"
evidenceType: "Host-tested C11 cores & iOS MVP · board bring-up & road tests pending"
diagramType: "bike"
diagramCaption: "Fig. 02 — Dual-role BLE cycling architecture pairing standard 0x1818 power telemetry with hardware-independent firmware cores and direct iOS HealthKit sync."
openQuestion: "Can a tri-color BWR e-ink display deliver crisp partial refresh rates on an ESP32-S3 under direct sunlight without ghosting or BLE dual-role packet drops?"
emailSubject: "Question about Folding-Bike Electronics Architecture"
---

## 1. Problem & Definition

- **User:** A rider building and riding a custom 451-wheel folding bike who wants a compact bike computer, coordinated front/rear lights, power measurement, and lossless workout sync into Apple Health.
- **Trigger moment:** Commercial cycling ecosystems lock lights and sensors behind proprietary walls, drop power or cadence metrics across multi-hop bridges into Apple Health, and rarely fit compact folding-bike geometry (short cranks, tight cockpit space).
- **Constraints:** Developing four custom embedded devices plus a mobile app simultaneously invites hardware bottlenecks—waiting on PCBs, display drivers, and waterproofing blocks software and protocol verification unless the system boundaries are decoupled up front.
- **Success criterion:** Define an open, standards-compatible BLE topology and prove both the **iOS HealthKit lossless write path** and **hardware-independent C11 firmware logic** before committing to full board bring-up and road calibration.

## 2. System Architecture & Key Trade-offs

The suite centers on an ESP32-S3 bike computer acting as a **dual-role BLE bridge**: it connects downward as a BLE Central to the headlight, taillight, and power meter while exposing itself upward as a BLE Peripheral to the iOS companion app.

<!-- work-tradeoff-diagram:bike -->

### Key engineering trade-off

- **Option considered — single proprietary protocol & hardware-first prototyping:** Faster to hack together a one-off wireless link between custom boards, but locks out third-party head units or watches and ties every algorithm test to fragile bench wiring.
- **Chosen path — standard BLE GATT (`0x1818` Cycling Power, optional Varia-compatible taillight service) + pure C11 hardware-independent cores + iOS MVP first:** Separating pure C11 logic (`bike_proto`, `computer_core`, `headlight_core`, `taillight_core`, `power_core` with zero dynamic allocation and injected millisecond ticks) allows deterministic host unit testing on desktop before touching ESP-IDF or nRF SDK drivers. Building the SwiftUI iOS HealthKit pipeline first validates the biggest differentiation—writing complete `HKWorkout` records with cycling power, cadence, speed, and GPS route—using standard `0x1818` fixtures.
- **Cost accepted:** Dual-role BLE scheduling on ESP32-S3 and maintaining strict byte-for-byte parity between the C11 protocol codec and Swift parser require explicit integration discipline once real radios and displays enter the loop.

### Scope boundary

This engineering note documents the system topology, protocol choices, host-verified C11 firmware cores, and iOS MVP architecture for a personal DIY folding-bike build rather than a commercial product claim.

## 3. Verified Output & Current Limits

### What is verified in this note

- Complete multi-subsystem specifications and BLE GATT topology covering the dual-role bike computer, headlight, taillight, and single-sided strain-gauge power meter.
- Five hardware-independent C11 firmware core components (`bike_proto`, `computer_core`, `headlight_core`, `taillight_core`, `power_core`) compiled under `-Wall -Wextra -Werror` with host unit test suites covering CPS `0x1818` encoding, cadence, auto-dimming, brake detection, thermal guards, and GPX record serialization.
- SwiftUI iOS App MVP (`FoldingBikeCore` + iOS adapter layer) implementing deterministic ride simulation, standard `0x1818` BLE parsing, atomic local JSON storage, and `HKWorkout` HealthKit sync logic with unit tests.

### Explicit boundaries & pending tests

- **Physical hardware bring-up pending:** ESP-IDF / Zephyr target shells, real BLE radio concurrency under dual-role load, and sensor drivers (HX711, MPU6050, GPS UART) have not yet completed end-to-end board bring-up.
- **High-risk hardware items unverified:** Tri-color BWR e-ink LUT tuning and partial-refresh behavior on physical glass, iPhone real-device HealthKit/CoreBluetooth acceptance, and long-term strain-gauge waterproofing and road torque calibration remain open verification milestones.
