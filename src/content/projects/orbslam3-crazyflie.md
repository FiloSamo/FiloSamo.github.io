---
title: "SLAM on a Crazyflie Drone using ORB_SLAM3"
year: 2025
summary: "Real-time monocular SLAM architecture connecting a Crazyflie micro-drone to a ROS 2 server running ORB_SLAM3."
category: "Robotics"
tags: ["ROS 2", "ORB_SLAM3", "SLAM", "Crazyflie", "Wi-Fi / BLE"]
imagePublic: "/media/demo.gif"
imageAlt: "Real-time SLAM mapping demo on a Crazyflie drone"
repoUrl: "https://github.com/FiloSamo/ORBSLAM3_CRAZYFLIE"
order: 3
---

Implemented a real-time Simultaneous Localization and Mapping (**SLAM**) pipeline for a **Crazyflie** micro-drone using **ORB_SLAM3**.

The distributed architecture consists of:

- A ground-station server running **ROS 2** and **ORB_SLAM3** for feature extraction, tracking, and map reconstruction
- The Crazyflie drone streaming camera frames and telemetry over **Wi-Fi** and **Bluetooth**

The setup achieves real-time localization and trajectory estimation despite the drone's tight onboard compute constraints.
