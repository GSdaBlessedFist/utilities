# Utilities

A collection of reusable helper functions and logic snippets.

## SEARCH INDEX
* **CONSOLE_HELPER** - Location: `/helpers/consoleHelper.js`. Simplifies color-coded logging.
* **BACKEND_LOGGER** - Location: `/helpers/backendLogger.js`. Provides color-coded backend logging with automatic timestamps, caller location, logging levels, and optional file output.
* **DELTA_LOGGER** - Location: `/hooks/useDeltaLogger.js`. Tracks state changes in React components.
* **USE_ANGULAR_SPRING** – Location: `/hooks/useAngularSpring.js`. Generic spring–damper based angular motion hook for 3D objects.
* **HELPER_MIXINS** - Location: `/scss/mixins.scss`. Helper mixin's for prototyping 
* **JSON_SKELETON_GENERATOR** - Location: `/scripts/jsonShapeExtractor.js`. Generates empty skeletons for any JSON file for safe initial state in React providers.
---

## HOW TO USE
1. Clone the repo: `git clone https://github.com/GSdaBlessedFist/utilities`
2. Copy the file you need into your local project.
3. Install any required dependencies in your project. `backendLogger.js` requires Chalk: `npm install chalk`.

## RECENT UPDATES
- [01/06/26] Added **HELPER_MIXINS** for design prototyping.
- [12/17/26] Added **BACKEND LOGGER** for color-coded backend logging, automatic caller information, and optional file output.
- [12/23/25] Added **CONSOLE_HELPER** for handling [console.logging with source,color].
- [12/23/25] Added **DELTA_LOGGER** for handling [dynamic state watching].
- [01/17/26] Added **JSON_SKELETON_GENERATOR** for creating safe initial React state from any JSON file.
- [01/20/26] Added **USE_ANGULAR_SPRING** spring–damping for 3D objects
