---
title: "Projected Augmented Reality and Reactive Motion Planning"
year: 2026
summary: "Projected Augmented Reality (PAR) framework and custom MoveIt Hybrid Planning plugins developed at Eurecat for safe, intuitive human-robot collaboration."
category: "Robotics"
tags: ["ROS 2", "MoveIt", "Projected AR", "C++", "Human-Robot Collaboration"]
image: "../../assets/images/eurecat_foto.jpeg"
imageAlt: "Collaborative robot cell with projected augmented reality at Eurecat"
video: "/media/speed_up.mp4"
featured: true
order: 1
---

Project realized at **Eurecat** (Barcelona) during my robotics research internship and Master's thesis.

### Overview

The goal of the project was to enhance human-robot collaboration by combining spatial feedback with adaptive robot motion. I developed a **Projected Augmented Reality (PAR)** framework capable of displaying real-time information directly onto the robot's workspace, including:

- End-effector trajectories and motion intent
- Highlighted objects of interest
- Contextual task instructions for the human operator

### Reactive Motion Planning

In parallel, I explored the **MoveIt Hybrid Planning** architecture in ROS 2, implementing custom plugins that enabled a seamless transition from simulation to the physical robotic arm. These plugins resolved several limitations present in the official upstream implementation and improved responsiveness in dynamic environments.
