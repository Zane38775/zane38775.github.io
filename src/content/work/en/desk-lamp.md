---
slug: desk-lamp
index: "02"
title: "Direct-Drive Articulated Desk Lamp"
category: "Mechatronics · Motion Control"
question: "What should one joint prove before five move together?"
summary: "Independent mechatronics exploration testing whether a single brushless direct-drive joint can combine smooth hand-guided positioning with steady holding torque before scaling to a five-axis articulated arm."
role: "Independent hardware & control exploration"
stage: "Single-joint architecture & verification"
date: "2026"
lastVerified: "Dec 2026"
evidenceType: "Single-joint trade-off notes · load & thermal pending"
diagramType: "lamp"
diagramCaption: "Fig. 02 — Single-joint direct-drive control loop balancing gravity compensation and back-drivable manual override."
openQuestion: "How much continuous holding torque can a compact direct-drive joint sustain within a safe enclosure temperature rise without adding gear backlash?"
emailSubject: "Question about Direct-Drive Articulated Desk Lamp"
---

## 1. Problem & Definition

- **User:** Someone working at a desk who wants a task lamp that can follow software presets when needed, yet still be grabbed and repositioned naturally by hand at any moment.
- **Trigger moment:** Motorized fixtures built with high-ratio gearboxes resist hand adjustment or require switching into a separate manual mode, breaking physical immediacy.
- **Constraints:** A multi-axis articulated lamp compounds mass, wiring torque, and gravity load down the kinematic chain—if the base joint cannot feel effortless and stay cool under static hold, adding four more axes only multiplies failure modes.
- **Success criterion:** Prove on a **single joint** that torque-controlled direct drive can hold a representative arm load steadily while yielding smoothly to human hand force.

## 2. System Architecture & Key Trade-offs

Instead of designing a full five-axis lamp assembly up front, the work deliberately isolates one motorized joint with closed-loop angle sensing and torque-based control.

<!-- work-tradeoff-diagram:lamp -->

### Key engineering trade-off

- **Option considered — geared stepper or high-reduction servo drive:** Delivers high static holding torque in a small motor footprint and stays in place when unpowered, but introduces gear backlash, mechanical noise, and poor back-drivability when pushed by hand.
- **Chosen path — brushless direct-drive joint with gravity compensation:** Removing the gearbox eliminates backlash and makes manual hand positioning immediate and quiet. Software estimates the gravitational torque from joint angle and commands only the balancing current, allowing the joint to float smoothly under hand force and settle where released.
- **Cost accepted:** Direct-drive motors must generate holding torque continuously through stator current, making continuous thermal dissipation, power-off safety behavior, and torque margin far tighter than in geared mechanisms.

### Scope boundary

This exploration focuses on single-joint mechanical layout, sensing-to-torque loop architecture, and manual compliance behavior prior to committing to full five-axis kinematics.

## 3. Verified Output & Current Limits

### What is verified in this note

- Problem decomposition isolating gravity compensation, back-drivable manual override, and static holding stability as the gating single-joint criteria before multi-axis expansion.
- Control architecture framing angle feedback, gravity torque feedforward, and manual compliance around a single direct-drive axis.

### Explicit boundaries & pending tests

- **Not a completed five-axis product:** Full five-axis coordination, cable routing across multiple joints, and industrial enclosure design have not been finalized or claimed here.
- **Load capacity and thermal rise pending:** Sustained payload limits, steady-state coil temperature under worst-case cantilevered angles, and power-loss braking behavior require instrumented bench testing before publishing quantitative specs.
