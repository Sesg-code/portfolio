# Smena 01 · Developer handoff

A desk lamp for Luch, a fictional lighting brand. Specifications, price and delivery options illustrate the flow. This prototype accepts no real orders.

## Goal

Help a shopper check if the lamp fits under a shelf and compare light for work and reading. The primary action is to leave an email address for a launch notification. Open index.html to try the prototype.

## Reference layouts

| Viewport | Reference | Composition |
|---|---|---|
| 1440 × 900 | Day and evening | Copy and pre-order on the left, lamp on the right, light controls below |
| 390 × 844 | smena-phone.jpg, smena-night.jpg | Lamp centred below the heading, colour temperature near the model name, controls above the price and button |
| 320 × 568 | Small phone | Compact header, image takes 68% of the height |
| 375 × 812 | smena-dimensions.jpg, smena-error.jpg | Dimensions dialog and recovery from an invalid email |

Use the vertical layout for portrait and square screens, or widths up to 760 px with an aspect ratio up to 1.2. See the media queries in index.html. Allow vertical scrolling on short screens. Preserve image proportions. Keep the centre of the shade at approximately 71% of the width in landscape and at the centre on phones.

## Type and colour

Onest, local WOFF2. Heading weight 550, model number 405, body 400, button 510. Desktop margins 6.1vw within 34–122 px. Mobile margins 5.4vw within 20–48 px.

| Token | Day | Evening |
|---|---|---|
| Text and primary button fill | #191A18 | #FFFCF5 |
| Primary button text | #F9F8F4 | #181616 |
| Accent | #F04312 | #FF7447 |

## Interactions

| Action | Expected result |
|---|---|
| Load | Day, 4,000 K, brightness 85% |
| Switch to Evening | 2,700 K, background and text transition over 720 ms. Preserve brightness |
| Set brightness to zero | Light off. Keep the environment. Restore the selected light temperature when brightness increases |
| Adjust with arrow keys | 5% increments from 0 to 100%. Home and End go to the limits |
| Open Dimensions | Height 42 cm, shade diameter 39 cm, base diameter 20 cm |
| Go from Delivery to Pre-order | Close Delivery and focus the email field |
| Submit an empty or invalid address | Preserve input, show the error below it and return focus to the field |
| Submit test@example.com | Show a local confirmation, clear the field and make no network request |
| Dismiss a dialog | Click outside, use Close or press Escape to return to the same scene |
| Enable reduced motion | Disable transitions |

## Renders

Four 2000 × 1200 WebP renders from Blender 5.2 share camera coordinates. The pairs dayoff2000 / day2000 and eveoff2000 / eve2000 show the light off and on. The slider changes the opacity of the lit image. The browser does not need a 3D engine.

## Before launch

Confirm product specifications, pricing and delivery. Define email handling and connect the form. Prevent duplicate requests while submitting. On network failure, retain the input and offer a retry. Show confirmation only after a successful response. These changes are outside the current prototype.

## Suggested usability task

“You have a desk with a shelf 40 cm above it. Will the lamp fit? Show how it looks in the evening at 35% brightness. If you decide to use a different desk, how would you find out when the lamp goes on sale?”

Observe whether the participant notices the 42 cm height, finds the lighting controls and understands that payment is not required now. Record actions and points of confusion. Participant results have yet to be collected.
