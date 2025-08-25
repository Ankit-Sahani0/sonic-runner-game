# Sonic Runner Game

A fast-paced endless runner game built with JavaScript and the [Kaboom.js](https://kaboomjs.com/) library, inspired by the classic Sonic the Hedgehog series.

##  Gameplay

You control Sonic as he runs through the Chemical Plant Zone. The goal is to survive as long as possible by jumping over enemies and obstacles. The game's speed gradually increases, making it more challenging over time.

## Features

- **Endless Runner:** The level scrolls infinitely.
- **Jumping Mechanics:** Press the jump button to avoid enemies.
- **Enemy Spawning:** Classic "Motobug" enemies appear randomly.
- **Collision Detection:** Jump on enemies to destroy them. Colliding with them from the side ends the game.
- **Ring Spawning:** Rings appear periodically (collection logic can be added).
- **Dynamic Difficulty:** The game speed increases over time.
- **Sound Effects:** Includes sounds for jumping, destroying enemies, and getting hurt.

## How to Play

- **Jump:** Press the `Spacebar` (or the configured jump button) to make Sonic jump.

## Installation & Setup

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd sonic-runner-game
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Start the development server:**
    ```bash
    npm run dev
    ```
5.  Open your browser and go to the local address provided (usually `http://localhost:5173`).

## Technologies Used

- **JavaScript**
- **[Kaboom.js](https://kaboomjs.com/):** A fun and simple library for making games in JavaScript.
- **[Vite](https://vitejs.dev/):** A modern frontend build tool that provides a fast development experience.

## Future Ideas

- **Scoring System:** Implement a score based on distance, rings collected, and enemies destroyed.
- **Ring Collection:** Add logic for Sonic to collect rings and a UI to display the count.
- **Player Lives:** Give the player multiple lives or use rings as a shield.
- **New Enemies & Power-ups:** Introduce more enemy types and special items.
- **Enhanced Menus:** Improve the main menu and game over screens.
