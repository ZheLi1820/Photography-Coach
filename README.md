# Photography Coach — Rotation Guidance

**TC5003 · Activity 01 · Individual class exercise**  
Teachers College, Columbia University

**[Try Photography Coach in your browser](https://zheli1820.github.io/Photography-Coach/)** · Desktop simulation · Bring a reference photo

Sometimes a friend puts a lot of care into getting dressed up, and the photo I take makes the proportions look off. I’ve watched photography tutorials, but with the phone in my hands I still find myself wondering whether to step back, raise it, or change the angle.

I wanted a camera that could give me one useful suggestion while I was still framing the shot. For this first prototype, I started with rotation. **Could the viewfinder show me which way to turn and when to stop without making me read an angle?**

<p align="center">
  <img src="assets/photography-coach-demo.gif" width="360" alt="Photography Coach demo showing the rotation arrow shrinking as the camera aligns, returning after a turn, and confirming a second match before the shutter flashes.">
</p>

## Try it

1. Select **Add Reference**, choose an image, then select **Open Camera**.
2. Under **Test Only · Rotation**, press and hold **Left** or **Right**. Try going the wrong way first. Watch the arrow grow, then reverse direction and watch it shrink.
3. Release the button when **Matched** appears. Once the guide clears, rotate again to see it return.

**What’s simulated?** You choose a real photo. The prototype assigns it a random target angle without analyzing the image. The viewfinder displays a simulated scene, the buttons stand in for phone rotation, and the shutter flashes without taking or saving a photo.

## Designing the guidance

**Which way?** The arrow points toward a marker on the ring. Its length shows how far you still need to turn. As you get closer, the prompt changes from *A little more* to *Almost there*.

**When should the guide disappear?** In an early version, reaching the target locked the interaction. That felt awkward when I tried to adjust the shot again. I changed *Matched* to a brief confirmation. After 1.2 seconds the guide clears, leaving the viewfinder open for framing. A new turn away from the target brings the guide back.

## My contribution and AI assistance

I came up with Photography Coach, designed the viewfinder and rotation feedback, and tested each iteration in Chrome. I used **Codex** to help implement and revise the prototype in HTML, CSS, and vanilla JavaScript. Both simulated camera scenes were generated with AI.

An early build offered preset reference photos. I wanted people to bring their own examples, so I restored the file picker and kept the simulated angle fixed until they chose a different image.

<details>
<summary>TC5003 process notes · Selected prompts, testing, and reflection</summary>

### Selected prompts from Activity 01

**Narrowing the idea to rotation**

> “For Activity 01, I want to keep it simple and only test one part of this idea: helping the user rotate their phone to match the angle of the reference photo... For now, we don't need real AI image analysis or computer vision. We can simulate that the app already knows the target angle from the reference photo.”

**Keeping the user's own reference and showing distance**

> “I tested the latest version and realized that my previous request was misunderstood. I want to correct the reference-photo logic first... The reference photo should still come from the user's own uploaded file... whenever the user uploads a new reference image, the prototype should assign that uploaded image a new simulated target angle.”

> “As the user rotates in the correct direction and gets closer to the target, the arrow should gradually become shorter. If the user rotates in the wrong direction and moves farther away from the target, the arrow should gradually become longer again.”

**Simplifying the viewfinder**

> “The interface is cleaner now, but it still feels too much like a generic web/SaaS interface rather than a Photography Coach camera product.”

> “Do not display exact remaining-angle information such as ‘29° TO GO.’ Keep the underlying angle calculations internally, but present the user with simple, friend-like guidance such as ‘Rotate left’ or ‘Rotate right,’ with short natural feedback such as ‘A little more,’ ‘Almost there,’ and ‘Matched’ when appropriate.”

### Testing and reflection

I tested selecting and replacing a reference, opening the viewfinder, rotating in both directions, reaching the target, moving away, and matching again. I also checked the shutter feedback and refreshed the page to start over.

I expected the hardest part to be analyzing a photograph. Simulating the target exposed another problem. Even with a known angle, I still needed to understand what to do with my hands. Watching the arrow shorten gave me a cue I could follow while looking at the scene.

The word *viewfinder* made a difference in my revisions with Codex. I could tell the first layout felt wrong, but naming the part of the camera I was designing helped me explain where the guidance belonged and which controls should stay out of its way.

A future version could use a live camera and analyze the reference to guide framing, distance, or zoom. I’d still start with one adjustment at a time.

</details>

<details>
<summary>Implementation and local setup</summary>

Download or clone the repository and serve its root folder with a local web server. Open [index.html](index.html) in a browser. No build step or package installation is required.

- [index.html](index.html) contains the reference picker, viewfinder, SVG guide, and test controls.
- [style.css](style.css) defines the camera layout, match feedback, and shutter flash.
- [script.js](script.js) updates the scene and arrow as you rotate. The prompt changes at 8° from the target. A match registers within 0.7° or when a turn crosses the target.

</details>
