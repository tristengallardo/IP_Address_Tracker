# IP Address Tracker Project
## What does it do?
This is a web app that displays where inputted IP address/domain is located. For each search, the app displays: IP address, location(city, region, and postal code), timezone(UTC), the internet service provider and also an interactive map with a pin that moves to the certain address of the IP.

## Link to website

[IP Address Tracker](https://ipaddresstracker-taupe.vercel.app/)


## Screenshot of how it looks

![Desktop screenshot](./images/Screenshot%202026-12-17%20155712.png)

![Mobile screenshot](./images/Screenshot%202026-12-17%20155723.png)

## Installation

This project is plain HTML, CSS, and JavaScript

### 1. Get the files

Clone the repository:

git clone https://github.com/YOUR-USERNAME/ip-address-tracker.git

cd into folder

### 2. Get an IPify API key

1. Sign up for a free account at [geo.ipify.org](https://geo.ipify.org/).
2. Copy your key from the **My subscriptions** page. It starts with `at_`.
3. New accounts can take up to 2 minutes to activate.

### 3. Add your key

Open `script.js` and replace the value at the top of the file:

```js
const API_KEY = "YOUR_API_KEY_HERE";
```

### 4. Run it

Open the project folder in VS Code and use the Live Server extension.


## Challanges & Solution

A challenge I had was actually making sure that the map displayed. At first it didn't show at all or would siplay itself into the white box where the infomation gets displayed. I had to look through my code and found that the Javscript was drawing the map into the element with the id of mapDisplay while there was no actual id of mapDisplay in which I thought I had. After seeing this, I add the new id of mapDisplay to the map box. I also gave map box a height in my CSS file as without the height, it was stopping me from actually seeing the map display. After thaT I saw that the map was covering part of the info card so I ended up using z-index to put the info card on top. Now, my map and card sits perfectly how its supposed to. 