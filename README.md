# Schulnetz Plus

A Chromium extension for exploring grades in a supported school portal. It reads a recognized grades table, calculates weighted averages and lets students explore hypothetical outcomes. The interface is in German.

![School portal permission settings](docs/anteprima.png)

## Install and open

Load the extracted project directory using **Developer mode → Load unpacked** at `chrome://extensions` or `edge://extensions`. Sign in to your school portal normally and reload the grades page. On supported Schulnetz pages the controls appear alongside the table.

For another HTTPS school domain, open the extension options, enter the portal address, grant access and reload the grades page. The options screen also lets you remove the grant.

## Interpret a simulation

Choose the region, scale and rounding rules for your school before trying a target grade. For example, grades of 4 and 5 with weights of 2 and 1 give a weighted mean of 4.33 before rounding. A target calculation needs the existing total weight. An empty grade cell is treated as missing data.

The project includes Swiss, German and Austrian scale settings. A regional setting alone cannot determine an individual school's promotion policy. The generic adapter expects an HTML table with recognizable subject and average columns.

## Source and tests

`parser.js` reads portal tables, `math.js` implements the calculations and `regions.js` defines regional settings. `content.js` displays the controls. The options page manages additional portal permissions.

Run `node test-math.cjs` from the project root to check weighted means, target grades, rounding and regional cases. The [original German guide](docs/guida-originale.md) documents the supported scales and limitations.
