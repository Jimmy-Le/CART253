# Reflective Journal

---

## (NEW) 8 December 2026

Everything has been done today.
We did change a bit of ideas here and there to keep things interesting.

1. You control the player instead of having an NPC. I think this does give it some interesting gameplay.
2. Wall deployment is randomized instead of at mouse position. This invites the player to run around and collect them to survive.
3. Boss Health Threshold bonus is now only at 50% hp. This is mainly because i did not want to deal with the logistics of hitting each threshold (75, 50, 25) without worring about having too many rewards.
4. Added damage boost when the player is below 25% hp.
5. Added damage boost to the boss when it is below the 50% hp threshold
6. Instead of HP, Mana and Exp bars, i simply used text to save up on time and to give a more accurate reading for more precise healing
7. I didn't add in more boss attacks because the game is already pretty hard / overwhelming
8. When you lose, it doesn't reset entirely, you keep the same lvl, boss lvl and exp so you can keep trying again or earn more lvls to deal more damage.
9. At lvl 3, when you are full hp, healing will deal dmg to the boss at 50% of the healing value.
10. I am using internal timer of the skills as well as the interval to use as a cooldown instead of the actual cooldown value.

The only shame is that there is no proper description for all the features.

I have encorporated a lot of what ive learned from p5js, ranging from the events, all the different shapes and images, loops, functions, arrays, etc.

The really fun part was making the little animations for the characters and skills. I also enjoyed doing the interconnected systems.
I do feel like some of the code can be reused, and a lot of it is unused mainly cause i decided to change course from my initial plans.
There was the checkCollision function that used "height" and "width", which some of my abilities used "h" and "w" and i didn't noticed until waaay later. So the quickest way to change it was to make a checkCollisonPlus(). It is not the best, but since my code is using both terminologies, it would cause issues to get rid of it.

## 27 November 2026

I did not work on it this week :/

I was going to start programming on Wednesday during the lab, but I was having an allergic reaction to some chocolate that I ate earlier. I went home and passed out until the next day, so no progess this week.

## 20 November 2026

For this week, I planned out the visuals and stuff that I would need for the Healing Game.

I drew out the UI and thought about how the different abilities would look
![Healing](./Image/Healing.png)

The boss monster would reside at the top of the screen, which the Bunny would passively shoot and chip away at its HP.

### Attributes

Levels: After reaching certain milestones in the boss HP bar, the Bunny levels up and gains more HP, Mana Points, and ability scale off of it

HP: Health Bar, it will maybe decay on its own? We'll see if it is too easy

MP: Mana Point Bar, it will be an integer and work like an ammo system

### Skills

![Skills](./Image/Attributes.png)

The left click would be a point and click healing, It heals very little, but there is a very low cooldown time, so it can be held down or used very often.

The middle click will send a quick missile up / down from the edges of the screen towards the x position of the mouse. It will heal the Bunny on hit.

The right click will consume a Mana Point to deploy a wall, which heals the Bunny whenever it walks into it. The wall lasts forever and there is a slight cooldown to deploy a new wall. The player can press R to reset all walls and retrieve back the mana points.

The Space Button will consume 5 Mana Points to deploy a zone around the Bunny, which heals a small amount every second and reduces the amount of damage received by half(?). The zone will not move and only 1 may be placed at a time. The Area size will scale off of the Bunny's Level.

## Enemy Skills

![Enemy Skills](./Image/Boss_Attacks.png)
![Other Attributes](./Image/Attributes_2.png)
Lazer Beam & Balls: We will reuse the same stuff as previous prototype
Falling Arrows: Arrows fall down from the upper border
Poison Gas: Fields of gas spawns on the map and changes position when reaching different Boss HP milestones

---

## 13 November 2026

For this week, I guess I will write about what kind of ideas I am thinking about doing for my final project.

### 1. Bullet Hell Game

This would be a continuation of last weeks project with all the projectile and dodging. But instead there would be a way for you to "attack back" or make progress. For example, you have to get in a circle and stay there for a few seconds to gain points. There could also be a boss monster that you can shoot back at.

### 2. Healing Game

I really like healing in games, but soooo many games have such boring healing mechanisms, like target and ally and press a button. I would like to explore different options of doing this. One idea is having a NPC character run around the canvas taking damage and shooting at an enemy, and you follow them around and heal them with different methods. As the enemy reach certain HP breakpoints, they transition into different phases which makes them deal more damage, but you also unlock more skills.

1. Mouse leftclick and drag would draw a wall, where when the NPC walks through it, gets healed.
2. Rightclick would create a little tower that heals the NPC when it is within its radius
3. Scroll wheel up/down will shoot a projectile from the edge of the screen towards the x position of the mouse, if it collides with the player, it will heal them

In the end I think i will go with Option 2 since it is kind of a mix of both, but has more details .

---

## 6 November 2026

For this assignment, you told me it was okay if I did 1 really good one. Hopefully this one is good enough~

So this prototype is inspired by Undertale, where the objective during fights is to avoid projects and attacks.

I first started by sketching out my idea.
Unfortunately, I only had time to implement 2 out of the 3 attack patterns.

![sketch](./Assignment6/Prototype1/assets/images/sketch.png)
This attack pattern would make a lazer beam at the position the the player is in. There would be a small timeframe for the player to avoid it, then it would go into attack mode.

When I was programming it, I accidentally made it look like it was charging up. It was supposed to be multiple columns around the player, but making them all really close gave the impression of a high energy beam. So I kept it in :smile:

![sketch2](./Assignment6/Prototype1/assets/images/sketch2.png)
This attack pattern would have balls fly towards the player and continue in the same direction.

![sketch3](./Assignment6/Prototype1/assets/images/sketch3.png)
This attack pattern would have made falling arrows from the sky like rain. I technically have time to implement this as of writing this, buuuuuuut I am cutting it close to the deadline.

I originally wanted to make it cycle through the different attack patterns, but I thought it would be more interesting if both happened at the same time to increase the difficulty.

Some issues that i came across is properly snapshotting the players position for the attacks to stick to. Otherwise it would keep following the player.
According to google, I needed to use vectors instead of just x and y to be able to make a copy. That didn't work, what i needed to actually do was store the coordinates inside the objects when initialzing, then using that position instead of the players position.

The other thing is that i had no idea how to get the ball to move towards a certain point and keep moving in that direction. Using just -1 or +1 for the x / y would make them move in straight lines / diagonals instead of a specific point, so my best friend copilot suggested to use the Vector built in functions to find the difference between the 2 coordinates and then normalize the value.

![Overtale](./Assignment6/Prototype1/assets/images/image.png)

\*ps: I lowkey should've asked if I could do 1 big prototype from the beginning.
It is so much more fun to just keep adding things in instead of splitting my focus on 3 different ones :skull:

But oh well

---

## 30 October 2026

I have read the feedback from the other assignments, and for this assignment I tried to keep that in mind while working on it.

- There should be a a good amount of commit messages
- The prototypes are a bit more diverse and creative (in my opinion at least)

For the first prototype, I wanted to make a little "board game" where the movement is intended to be on tiles and similarly to pac-man you run around eating a coin.
The main challenges is ensuring that the player and coin don't spawn out of bounds and are centered inside the tiles.
So by using helper functions, I calculate the potential position of the player and return a boolean indicating if that new position is valid or not. This is also reused for the next coin position, as I want it to spawn on a tile that is adjacent to the player.

I then added in a text with the amount of coins to gamify it a bit more
![Eat Coin](./Assignment5/Prototype1/assets/images/image.png)

For the second prototype, It is a tree with falling leaves.
I thought the idea of making leaves fall slowly and sway left and right would be interesting to make.
I used functions in a way to not manually create multiple objects and incorporated the arrays from the lecture to be able to individually give each leaf its own movement.
The shaking of the leaves was originally an accident, since i generally use the random function to randomly determine if an object should have a positive or negative movement, but forget that it returns a float value instead of an int. So this time i gave it a large range of values and it ended up giving me this erratic motion that is pretty good for falling leaves.
Using the modulo opperator, I can also easily cycle through the leaves again, which is kind of like the cycle of a tree.

![Fall](./Assignment5/Prototype2/assets/images/image.png)

For the third prototype, I wanted to use functions to rotate the positions of the circles when it is on play mode.
However, due to time constraints, I will instead give the illusion that it is spinning around by having colored circles circle around in a circle.
It isn't too complex, but i think it looks neat.

## ![Pause/Play](./Assignment5/Prototype3/assets/images/image.png)

## 19 October 2026

Events are fun things to look into. I usually stuggle with this topic, but with the in-class challenge and p5js's version of them make it a lot more understandable.

Unfortunately, this past week I have been swamped with work from other classes and work :|
Thus, this week focuses more on using different types of events rather than being super creative and complex with it.

For Rock Stacker, I wanted to work with the drag and drop event.
At first I only used the drag and drop, but that caused a weird bug where the rocks wouldn't follow the mouse cursor. Instead it would teleport and stop moving. After looking around, the solution was to incorporate a `mousePressed()` event to "select" the rock.

There is also a "bug" where the code is set up so that the rocks don't fall into each other by checking collisions. But, that made it so that when the rocks touch eachother midair, they both stop falling. I kept in the "feature" cause it was kinda fun to remove the rock underneath and stack it on top.

![Rock Stacker](./Assignment4/Prototype1/assets/images/Rocks.png)

For Carnival, I wanted to use keyboard events.
The first thing that popped up in my head is that one hammer game with the bell. This also gave me the opportunity to experiment with using sound effects.
I tried using the p5.js's `loadSound()`, but it was causing me a bunch of errors. So i instead used the p5.js's DOM `createAudio` to handle it, and it worked perfectly.

![Carnival](./Assignment4/Prototype2/assets/images/image.png)

At the point of making Insomnia, I was bombarded with all the anouncements of the assignments due xd.
So I kept it simple and made it use a simple `mouseMoved()` event to wake up the eye. I then later include `mousePressed()` to include more mouse stuff.

![Insomnia](./Assignment4/Prototype3/assets/images/image.png)

---

## 05 October 2026

This is gonna be a reoccuring topic, but I also don't really know what to do for the "Conditional" prototyping, so I just kinda did random projects that has an if/else statement in it.

The first prototype is a Yoyo. I originally wanted to do a swinging stopwatch, but trying to apply a curve formula did not go well. Instead it was dragging on the floor for a bit and went up. I thought that was cool so I changed it a bit to become a Yoyo.

![Yo YoYo](./Assignment3/Prototype1/assets/images/yoyo.png)

I copied over assignment 2 as a base template, so the Pong showed up and I was wondering if there were ways for me to improve it (instead of starting a project from scratch xd)

In this prototype, I fixed up some pesky bugs in the original version:

- Needed to use an If Else instead of 2 If blocks (????) to make the ball hit the left/right sides and reset
- Separated the left and right paddle code to only push the ball in the opposite direction (prevents a lot of self pingponging )

I also made the paddle follow the mouse and have the ball accelerate upon hitting a paddle. This makes it fun to swing around.

![Power Pong](./Assignment3/Prototype2/assets/images/PowerPong.png)

For prototype 3, I wanted to make it so you spawn a ball, and it falls and bounces off the floor at half the height each time. But when I first clicked on the canvas, a line of balls showed up, and I thought it would be fun to make a canvas instead.

(I will probably keep that first idea for next week)

To make the canvas more user-friendly, i added in a reset button and a erase/draw toggle button

![Canvas](./Assignment3/Prototype3/assets/images/Canvas.png)

---

## 29 September 2026

I don't really know how to _do_ the variable challenge, since I kind of live and breath variables as a programmer.
So I just made projects that uses variables for movement, updates and storing data.

Considering that I was kinda confused on what to do, my first prototype is simply the dvd logo screen saver that bounces off walls and changes color. I used variables to update its position as well as randomly assign a new RGB color.

![Bouncy](./Assignment2/Prototype1/assets/images/Bounce.png)

For the second prototype, I kind of followed the same route, but I thought that doing Pong would be a fun progression.
Since I didn't want to actually program the controlled movement, I made it "auto" play instead.
In theory, if the ball escapes and hits the left or right wall it would reset its position back to the middle, but there were some weird bugs where it just gets stuck on the sides and vibrate. I couldn't debug it without ripping out my hair, so I made the paddle and ball speed consistent with each other, so they would _in theory_ never miss.

Same thing as the first prototype, I used variables to affect the movement of the ball and paddle.

![Auto Pong](./Assignment2/Prototype2/assets/images/AutoPong.png)

Finally for the third prototype, a game that I play (Honkai Star Rail) just released the animations for a new character which is heavily inspired by Alice in Wonderland. So I thought about doing a Cheshire Cat with its eyes. (Minus the teeths)

I used variables for the movement again and to store the positional data of each object on screen.

![I See You](./Assignment2/Prototype3/assets/images/ISeeYou.png)

## 21 September 2026

As of doing the challenge and prototypes, I didn't know anything about P5js so I had to look around the Reference and read through the examples to figure out how to use them. What I learned, is that most of the shape functions are formatted as (x,y) coordinates for each corner of the shape, while others are useing a starting coordinate and then width and height.

For my first prototype, I wanted it to be a more detailed drawing, so I used the different shapes to form a decently accurate piplup. I did try out to use the vertex shapes for more accurate figures, but that was painfully slow to setup, especially when trying to fine-tune the placements. I also wanted to have curvy shapes, so I tried using the bezier shapes, but I gave up and opted to use overlapping circles instead.
Overall, I really liked the results, but man did it take long to get the positioning right

![Piplup](./Assignment1/Prototype_1/assets/images/Piplup_SS.png)

For prototype 2, I wanted to try to procedurally generate the shapes (mainly cause I was tired of calculating coordinates). I was originally thinking about generating the Canada flag through a pointilism artstyle, with the plan being that I have an array of coordinates where it would not draw points once it reaches that point. However, that didn't work for some reason, but it does work with the inverse of generating points on where I **don't** want it to be. So instead, I wanted it to maybe have some columns of different colored points and I ended up with this pattern by shifting the points coordinate index by 1. It makes white circles that aren't actually there which looked cool.

![Circles](./Assignment1/Prototype_2/assets/images/Circles.SS.png)

For Prototype 3, I wanted to try making something animated and randomized, so I made it draw shapes of random colors. I did have to wipe the screen because it would keep generating and eating up all the memory of my computer and crashing the browser. So I used the deltaTime provided by P5js to help make the time to delete and spawn drawings consistent. There wasn't really much else with this one. I was really tired at this point.

![Random Rice](./Assignment1/Prototype_3/assets/images/RandomRice_SS.png)

Also I struggle to commit my changes a lot of the time. I often commit when I am done with a session rather than a section as I ADHD my way through different part rather than focusing on one thing. For this course, I will try to be mindful, but like I will sometimes do things in batches.

---

## 8 September 2026

Imma be real, while I am more experienced with programming in general, I didn't know about GitHub Pages and how easy it was to set up.
I also didn't know that markdown files could be used as a webpage. It definitely feels a lot easier to write than HTML / CSS, however, the styling could use some work.
I will probably try to figure out a way to make it more colorful eventually. I will also probably use this to make a portfolio website once I figure out how to style it properly. If not, I can probably use HTML as a base instead.

## ![WebsiteScreenshot](./Image/websiteScreenshot.png)
