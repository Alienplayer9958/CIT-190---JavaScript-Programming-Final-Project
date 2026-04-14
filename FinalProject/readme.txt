
Project Overview:

This project is a multi-game fantasy-themed website created for the CIT 190 JavaScript Development course milestone. 
The website serves as a central hub where users can access three separate interactive games, 
each designed to demonstrate different HTML, jQuery, JavaScript and DOM manipulation techniques.

Game 1 – Fantasy Drag and Drop:

This game allows players to drag and drop fantasy-themed items onto the correct characters. 
The goal is to match items correctly using drag-and-drop interactions powered by jQuery, jQuery UI, and stylized with CSS. 
Players receive feedback when items are correctly or incorrectly placed, 
and a win screen appears once all correct matches are completed.
Additional features such as shuffling the draggable items, more draggable items, more characters, and timer features may be added later.

Game 2 – Fantasy Chase

This game allows players to chase a fairy (represented as circle for now).
The goal is to catch the fairy while avoiding obstacles, powered by HTML5 Canvas, JavaScript, and stylized with CSS.
Players receive feedback when colliding with an obstacle and losing, and a score displayed above the Canvas Game.
A lose screen will display once the player collides with 3 obstacles.
Additional features such as a timer, speed up features, and difficulty settings may be added later.

Game 3 – Fantasy Shape Memory

This game is a memory-based challenge where players must watch a sequence of shapes and then repeat the sequence
in the correct order. Each round increases in difficulty by adding more shapes to the sequence. 
The game tracks rounds, mistakes, and includes visual feedback, animations, and a progress bar. 
Additional features such as difficulty settings and distractions may be added later.

Target Audience:

This website is designed for casual gamers and students who enjoy simple, 
visually engaging browser games with a fantasy theme.

Design & Theme:

The overall design uses a dark fantasy aesthetic with glowing accent colors (purple, blue, green, and pink).
The interface is intended to feel immersive while remaining simple and easy to navigate. 
Each game maintains a consistent visual style while offering different interactive mechanics.

Technologies Used:

- HTML5 for structure
- CSS3 for styling and layout
- JavaScript for game logic and DOM manipulation
- jQuery and jQuery UI for drag-and-drop functionality

Project Structure:

FinalProject/
	index.html (Main Game Hub)
	game1.html
	game2.html
	game3.html
	readme.txt

	css/
		index.css
		Game1.css
		Game2.css
		Game3.css

	js/
		Game1.js
		Game2.js
		Game3.js

	images/
		(all game assets and graphics)

Notes:

This project was developed in stages with a focus on functionality first, followed by visual enhancements 
and additional features. All code is original unless otherwise noted and credited in the project files.

Current Issues / Bugs:

Game 2 (Fantasy Chase):
- The movement system is currently basic and may feel too fast or too slow depending on the player.
- Collision timing with obstacles is sometimes slightly inconsistent due to canvas update timing.
- The game does not yet include difficulty scaling or levels.

Game 3 (Fantasy Shape Memory):
- Rapid clicking during sequence playback can occasionally cause input timing issues.
- The game currently does not save high scores or progress between sessions.

Game 1 (Fantasy Drag and Drop):
- Draggable placement can occasionally overlap in edge cases depending on screen size.

Plans to Resolve Issues:

- Improve movement balancing in Game 2 by fine-tuning speed variables and obstacle timing.
- Refactor collision detection in Canvas to make hit detection more consistent.
- Add input locking during sequence playback in Game 3 to prevent accidental clicks.
- Improve responsive layout adjustments for smaller screens.
- Consider adding localStorage to save high scores or progress in future updates.

Future and Additional Features: 

- Add difficulty settings (easy, medium, hard) across all games.
- Add sound effects and background music for improved immersion.
- Add high score tracking using localStorage.
- Add animated transitions between game states.
- Improve mobile responsiveness for all games.
- Add additional levels or stages for each game to increase replay value.

Copyright and Reproduction:

This project is created for educational purposes as part of CIT 190 JavaScript Development coursework.

All code is original unless otherwise credited in the project files.

Game assets (images) are used under free-use licenses and are credited within the respective HTML files.

This project may not be redistributed or reused for commercial purposes without permission from the author.

Author: Alainna Carmon
Date: April 13, 2026