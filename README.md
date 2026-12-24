# missingLetterDetector

Find the first missing letter in an otherwise consecutive sequence. For example, `fearNotLetter("abce")` returns `"d"`.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [How to Contribute?](#how-to-contribute)
- [What's Next?](#whats-next)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

## About

Pass `fearNotLetter` a string of English letters in ascending order, all in the same case. The function uses the first letter as its starting point, so it can only detect gaps between letters you supply.

| Input | Return value |
| --- | --- |
| `"abce"` | `"d"` |
| `"MNP"` | `"O"` |
| `"stuv"` | `undefined` |
| `""` | `undefined` |

## Features

- Start anywhere in the alphabet.
- Get the first missing letter even if several are missing.
- Receive `undefined` when the sequence is consecutive.

## Tech Stack

Plain JavaScript with no external dependencies. The command below uses Node.js.

## Architecture

At each index, `fearNotLetter` adds the index to the first letter's UTF-16 code unit. It compares that expected value with the actual value from `charCodeAt()`. At the first mismatch, `String.fromCharCode()` converts the expected value back to a character.

The scan takes **O(n)** time in the worst case and uses **O(1)** extra space.

## Project Structure

- [script.js](script.js) contains the function and a console example.
- [README.md](README.md) explains usage and assumptions.

## Getting Started

With Git and [Node.js](https://nodejs.org/) installed, run these commands in a terminal.

```sh
git clone https://github.com/JackSawyerWATX/missingLetterDetector.git
cd missingLetterDetector
node script.js
```

The bundled example prints `undefined` because it checks the complete lowercase alphabet. To see a gap detected, replace the last line of [script.js](script.js) with the following and run `node script.js` again.

```js
console.log(fearNotLetter("abce")); // d
```

## Configuration

No environment variables or configuration files are required. Change the string passed to `fearNotLetter` to check another sequence.

## Security

The script runs locally and makes no network requests. It assumes valid input. If accepting user input, check for repeated letters, mixed case, and out-of-order characters first. The function treats any mismatch as a gap.

## How to Contribute?

Fork the repository, create a branch, and run `node script.js` to check your changes. In your pull request, include sample inputs and the results you expect.

## What's Next?

- Add automated tests for gaps, consecutive sequences, and empty strings.
- Export the function so other scripts can import it without running the example.

## License

This repository does not specify a license.

## Acknowledgements

The function name comes from the classic “Fear Not Letter” coding exercise.

## Author

[Jack Sawyer](https://github.com/JackSawyerWATX)
