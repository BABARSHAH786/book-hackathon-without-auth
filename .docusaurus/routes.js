import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/blog',
    component: ComponentCreator('/blog', 'b2f'),
    exact: true
  },
  {
    path: '/blog/archive',
    component: ComponentCreator('/blog/archive', '182'),
    exact: true
  },
  {
    path: '/blog/authors',
    component: ComponentCreator('/blog/authors', '0b7'),
    exact: true
  },
  {
    path: '/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/blog/authors/all-sebastien-lorber-articles', '4a1'),
    exact: true
  },
  {
    path: '/blog/authors/yangshun',
    component: ComponentCreator('/blog/authors/yangshun', 'a68'),
    exact: true
  },
  {
    path: '/blog/first-blog-post',
    component: ComponentCreator('/blog/first-blog-post', '89a'),
    exact: true
  },
  {
    path: '/blog/long-blog-post',
    component: ComponentCreator('/blog/long-blog-post', '9ad'),
    exact: true
  },
  {
    path: '/blog/mdx-blog-post',
    component: ComponentCreator('/blog/mdx-blog-post', 'e9f'),
    exact: true
  },
  {
    path: '/blog/tags',
    component: ComponentCreator('/blog/tags', '287'),
    exact: true
  },
  {
    path: '/blog/tags/docusaurus',
    component: ComponentCreator('/blog/tags/docusaurus', '704'),
    exact: true
  },
  {
    path: '/blog/tags/facebook',
    component: ComponentCreator('/blog/tags/facebook', '858'),
    exact: true
  },
  {
    path: '/blog/tags/hello',
    component: ComponentCreator('/blog/tags/hello', '299'),
    exact: true
  },
  {
    path: '/blog/tags/hola',
    component: ComponentCreator('/blog/tags/hola', '00d'),
    exact: true
  },
  {
    path: '/blog/welcome',
    component: ComponentCreator('/blog/welcome', 'd2b'),
    exact: true
  },
  {
    path: '/markdown-page',
    component: ComponentCreator('/markdown-page', '3d7'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '0bd'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '883'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '931'),
            routes: [
              {
                path: '/docs/Chapter 1 Introduction to Physical AI/digital-to-physical',
                component: ComponentCreator('/docs/Chapter 1 Introduction to Physical AI/digital-to-physical', '5b5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 1 Introduction to Physical AI/history-evolution',
                component: ComponentCreator('/docs/Chapter 1 Introduction to Physical AI/history-evolution', '82e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 1 Introduction to Physical AI/humanoid-landscape',
                component: ComponentCreator('/docs/Chapter 1 Introduction to Physical AI/humanoid-landscape', 'a4c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 1 Introduction to Physical AI/introduction',
                component: ComponentCreator('/docs/Chapter 1 Introduction to Physical AI/introduction', '187'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 1 Introduction to Physical AI/sensor-systems',
                component: ComponentCreator('/docs/Chapter 1 Introduction to Physical AI/sensor-systems', '7c2'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 2 ROS 2 Fundamentals/introduction',
                component: ComponentCreator('/docs/Chapter 2 ROS 2 Fundamentals/introduction', 'd20'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 2 ROS 2 Fundamentals/Launch files ka istemal aur parameter management',
                component: ComponentCreator('/docs/Chapter 2 ROS 2 Fundamentals/Launch files ka istemal aur parameter management', 'a60'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 2 ROS 2 Fundamentals/nodes-topics-services',
                component: ComponentCreator('/docs/Chapter 2 ROS 2 Fundamentals/nodes-topics-services', 'fd0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 2 ROS 2 Fundamentals/python-rclpy',
                component: ComponentCreator('/docs/Chapter 2 ROS 2 Fundamentals/python-rclpy', '954'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 2 ROS 2 Fundamentals/ROS 2 architecture aur core concepts.',
                component: ComponentCreator('/docs/Chapter 2 ROS 2 Fundamentals/ROS 2 architecture aur core concepts.', '22d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 3 Robot Simulation with Gazebo/Gazebo_Physics_Sensors',
                component: ComponentCreator('/docs/Chapter 3 Robot Simulation with Gazebo/Gazebo_Physics_Sensors', 'f25'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 3 Robot Simulation with Gazebo/gazebo_setup',
                component: ComponentCreator('/docs/Chapter 3 Robot Simulation with Gazebo/gazebo_setup', 'ec5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 3 Robot Simulation with Gazebo/Introduction to Unity for robot visualization',
                component: ComponentCreator('/docs/Chapter 3 Robot Simulation with Gazebo/Introduction to Unity for robot visualization', '0b0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 3 Robot Simulation with Gazebo/URDF and SDF robot description formats',
                component: ComponentCreator('/docs/Chapter 3 Robot Simulation with Gazebo/URDF and SDF robot description formats', '7cb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 4 NVIDIA Isaac Platform/AI-powered perception and manipulation',
                component: ComponentCreator('/docs/Chapter 4 NVIDIA Isaac Platform/AI-powered perception and manipulation', '4f6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 4 NVIDIA Isaac Platform/NVIDIA Isaac SDK and Isaac Sim',
                component: ComponentCreator('/docs/Chapter 4 NVIDIA Isaac Platform/NVIDIA Isaac SDK and Isaac Sim', '689'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 4 NVIDIA Isaac Platform/Reinforcement learning for robot control',
                component: ComponentCreator('/docs/Chapter 4 NVIDIA Isaac Platform/Reinforcement learning for robot control', 'a45'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 4 NVIDIA Isaac Platform/Sim-to-real transfer techniques',
                component: ComponentCreator('/docs/Chapter 4 NVIDIA Isaac Platform/Sim-to-real transfer techniques', '3a1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 5 Humanoid Robot Development/Bipedal locomotion and balance control',
                component: ComponentCreator('/docs/Chapter 5 Humanoid Robot Development/Bipedal locomotion and balance control', '16d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 5 Humanoid Robot Development/Humanoid robot kinematics and dynamics',
                component: ComponentCreator('/docs/Chapter 5 Humanoid Robot Development/Humanoid robot kinematics and dynamics', '3bc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 5 Humanoid Robot Development/Manipulation and grasping with humanoid hands',
                component: ComponentCreator('/docs/Chapter 5 Humanoid Robot Development/Manipulation and grasping with humanoid hands', 'c27'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 5 Humanoid Robot Development/Natural human-robot interaction design',
                component: ComponentCreator('/docs/Chapter 5 Humanoid Robot Development/Natural human-robot interaction design', '172'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 6 Conversational Robotics/Integrating GPT models for conversational AI in robots',
                component: ComponentCreator('/docs/Chapter 6 Conversational Robotics/Integrating GPT models for conversational AI in robots', 'a7c'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 6 Conversational Robotics/Multi-modal interaction',
                component: ComponentCreator('/docs/Chapter 6 Conversational Robotics/Multi-modal interaction', 'd49'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/Chapter 6 Conversational Robotics/Speech recognition and natural language understanding',
                component: ComponentCreator('/docs/Chapter 6 Conversational Robotics/Speech recognition and natural language understanding', 'a5d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro',
                component: ComponentCreator('/docs/intro', '61d'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', '2e1'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
