#!/bin/bash
# Run from video-system/. Fetches what is not stored here because this repo is public:
# brand photos (from the private ad-intelligence repo) and other companies' logos and pages.
A=${1:-../../ad-intelligence/demo/assets}; mkdir -p img/r img/wall
[ -f $A/studio/sky.jpg ] && cp $A/studio/sky.jpg img/
curl -s -o img/r/glogo.png https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png
echo "Next: node tools/capture.js <name> <url> for each page. Always check the shot starts at the top of the page."
