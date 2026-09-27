# Photography Coach — Prototype 01: Rotation Guidance

## Original Idea

The idea for Photography Coach came from taking photos for my friends. Sometimes a friend puts a lot of effort into dressing up and looks great in person, but the photos I take still come out with strange proportions or angles. I have watched photography tutorials online, but when I am actually holding the camera, I often forget what I learned or know that something looks wrong without knowing what to do next—step back, zoom in, raise the phone, or change the composition.

Photography Coach is my idea for turning that photography knowledge into simple, real-time guidance that a beginner can immediately follow. In the larger concept, a user provides a reference photo and the system helps them recreate its photographic effect while shooting. For Activity 01, I narrowed this idea to **rotation guidance**. AI reference-image analysis is not implemented yet, so the target orientation is simulated while I focus on designing and testing the guidance interaction.

## How to Run

This project uses only HTML, CSS, and vanilla JavaScript. Open the project with a local development server and launch `index.html` in a browser such as Chrome. No additional packages or installation are required.

Upload a reference image, select **Open Camera**, and use the **TEST ONLY · ROTATION** controls to simulate rotating the device. Press and hold the left or right control to follow the rotation guidance toward the target.

## AI Tool and Selected Prompts

I used **Codex** to build and iterate on the prototype. My process was not a single prompt-to-result workflow: I tested each version in the browser, identified problems or mismatches, and then returned to Codex with more specific revisions.

### 1. Building the First Prototype

> “For Activity 01, I want to keep it simple and only test one part of this idea: helping the user rotate their phone to match the angle of the reference photo... For now, we don't need real AI image analysis or computer vision. We can simulate that the app already knows the target angle from the reference photo.”

This first prompt helped me reduce the larger Photography Coach idea into one testable interaction. I also asked Codex to create desktop simulation controls because the prototype would probably be tested on a computer rather than through actual phone motion.

### 2. Correcting and Revising the Interaction

> “I tested the latest version and realized that my previous request was misunderstood. I want to correct the reference-photo logic first... The reference photo should still come from the user's own uploaded file... whenever the user uploads a new reference image, the prototype should assign that uploaded image a new simulated target angle.”

> “As the user rotates in the correct direction and gets closer to the target, the arrow should gradually become shorter. If the user rotates in the wrong direction and moves farther away from the target, the arrow should gradually become longer again.”

This revision was important because an earlier AI-assisted iteration introduced built-in reference choices, which changed the original idea. Testing the result helped me recognize the mismatch and clarify the intended logic. This iteration also changed the arrow from a simple directional indicator into feedback about how close the user is to the target.

### 3. Refining the Final Interface

> “The interface is cleaner now, but it still feels too much like a generic web/SaaS interface rather than a Photography Coach camera product.”

> “Do not display exact remaining-angle information such as ‘29° TO GO.’ Keep the underlying angle calculations internally, but present the user with simple, friend-like guidance such as ‘Rotate left’ or ‘Rotate right,’ with short natural feedback such as ‘A little more,’ ‘Almost there,’ and ‘Matched’ when appropriate.”

In the final visual iteration, I asked Codex to separate ordinary camera controls from AI guidance more clearly and reduce the amount of technical information shown to the user. The calculations can remain complex internally, but the visible guidance should stay simple for someone who is not experienced with photography.

## Testing and Revisions

I tested the prototype repeatedly in Chrome while developing it. One early problem appeared after reaching the target orientation: the matched state effectively locked the interaction, which made continued testing difficult. I revised the behavior so that **Matched** appears briefly, the guidance disappears, and rotating away from the target brings the guidance back. This also allows the user to reach the target again instead of treating a match as the end of the interaction.

Testing also exposed design problems, not only code bugs. An early iteration introduced built-in reference choices, but seeing them in the working prototype made me realize that they changed the main idea of Photography Coach. I returned to user-uploaded references and used a stable simulated target for each reference instead. I also simplified the rotation feedback over several iterations: the final version uses arrow direction, changing arrow length, a target marker, and short phrases instead of showing exact angle information.

Before finalizing the prototype, I tested the full flow from uploading a reference through opening the camera, rotating in both directions, reaching and leaving the matched state, replacing the reference, using the shutter, and refreshing for a fresh start. The final version completed these tests without the earlier interaction problems.

## Reflection

At the beginning of this project, I thought the hardest part of Photography Coach would be getting AI to understand a reference image. That is still an important problem that this prototype does not solve, but building the rotation interaction made me realize that understanding the image is only part of the challenge. Even if the system knows the correct target, it still has to communicate that information in a way that someone without photography experience can immediately understand. During the iterations, I found that adding more information could actually make the interface more confusing. This is why I gradually removed exact angle information and relied more on the direction and length of the arrow, the target marker, and short feedback such as **Almost there** or **Matched**. The system can be complicated internally, but the guidance should feel simple and direct to the user.

Working with Codex also changed how I think about AI-assisted design and coding. Sometimes I could look at the result and immediately feel that something was wrong, but that feeling alone was not enough to make a useful revision. If I did not have a clear idea in my own mind of what I actually wanted, it was difficult to identify what specifically felt wrong or tell Codex how to change it. I realized that using AI effectively still requires me to develop my own design intention and judgment first. Domain knowledge also affects how clearly I can communicate that intention. For example, before I knew the term **viewfinder**, I knew that the camera layout did not feel right, but it was difficult to describe the structure I wanted. AI made iteration much faster, but I still needed to decide what the experience should be, recognize the difference between that intention and what I was seeing, and turn that difference into a specific revision.

## Current Limitations / Future Direction

The main limitation of this prototype is that it does not yet analyze the uploaded reference image. The target orientation is simulated, and the camera view and device rotation are also simulated for desktop testing. The prototype therefore tests how rotation guidance is communicated rather than whether AI can correctly understand a photograph.

I want to continue developing the remaining parts of Photography Coach rather than treating rotation guidance as the final system. Future versions could use real reference-image analysis and live camera input to guide zoom or focal length, composition and framing, focus, camera position and pitch, camera settings, and aspect ratio. As these features become more complex, I want to keep the principle I learned from this prototype: **the system can become more complex, but the guidance shown to the user should remain simple and actionable.**