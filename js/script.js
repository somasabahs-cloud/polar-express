
window.addEventListener("load", function () {

    // Variables

    let currentScene = "start";
    let inventory = [];

    let memoryLost = false;
    let reflectionFollowing = false;
    let girlTrust = false;
    let beingWatched = false;


    // Audio

    let voice = new Audio();
    voice.volume = 0.8;


    // Elements

    const image = document.getElementById("scene-image");
    const title = document.getElementById("scene-title");
    const story = document.getElementById("story-text");
    const choices = document.getElementById("choices");

    const chapter = document.getElementById("chapter");
    const time = document.getElementById("time");

    const inventoryText = document.getElementById("inventory-items");
    const restartButton = document.getElementById("restart-button");


    // Story

    const scenes = {

        // Chapter 1

        start: {
            chapter: "Chapter 1",
            time: "11:59 PM",
            title: "The Night Before Christmas",
            image: "images/christmas-eve.jpg",

            text: `It is Christmas Eve. Snow falls gently outside your bedroom window, and your house smells of cinnamon and gingerbread.

Suddenly, a loud train whistle breaks the peaceful silence. Outside stands an enormous steam train glowing with golden lights.

A conductor steps outside and looks directly towards your window.`,

            choices: [
                {
                    text: "Go outside and board the train",
                    next: "train",
                    item: "Golden Ticket"
                },
                {
                    text: "Speak to the conductor",
                    next: "conductor"
                }
            ]
        },


        // Conductor

        conductor: {
            chapter: "Chapter 1",
            time: "12:00 AM",
            title: "All Aboard!",
            image: "images/train.jpg",

            text: `The conductor smiles warmly and holds out a golden ticket.

"The North Pole, of course!" he says.

Behind him, you hear children laughing and Christmas music playing. You notice that his pocket watch has stopped moving.

Strangely, your name is already written on the ticket.`,

            choices: [
                {
                    text: "Accept the golden ticket",
                    next: "train",
                    item: "Golden Ticket"
                },
                {
                    text: "Return to your bedroom",
                    next: "stayHome"
                }
            ]
        },


        // Chapter 2

        train: {
            chapter: "Chapter 2",
            time: "12:00 AM",
            title: "A Magical Christmas Journey",
            image: "images/hot-chocolate.jpg",
            audio: "audio/girl-warning.mp3",

            text: `Inside the train, golden Christmas lights reflect against the polished wooden walls. Children sing while waiters serve hot chocolate.

A little girl beside you nervously whispers, "Whatever happens, do not lose your ticket."

Before you can respond, a waiter places a steaming cup of hot chocolate in front of you.`,

            choices: [
                {
                    text: "Enjoy your hot chocolate",
                    next: "forgottenMemory",
                    consequence: "memory"
                },
                {
                    text: "Ask the girl what she means",
                    next: "warning",
                    consequence: "trust"
                }
            ]
        },


        // Hot chocolate

        forgottenMemory: {
            chapter: "Chapter 2",
            time: "12:00 AM",
            title: "A Taste of Christmas",
            image: "images/hot-chocolate.jpg",

            text: `The hot chocolate tastes wonderful, reminding you of Christmas mornings with your family.

But suddenly, you cannot remember your mother's face, the colour of your bedroom walls or even your own address.

The waiter smiles and offers you another cup.

"Another one? You'll feel much better."`,

            choices: [
                {
                    text: "Accept another cup",
                    next: "forgottenEnding"
                },
                {
                    text: "Refuse and search your pockets",
                    next: "missingTicket"
                }
            ]
        },


        // The girl

        warning: {
            chapter: "Chapter 2",
            time: "12:00 AM",
            title: "A Christmas Secret",
            image: "images/train.jpg",

            text: `The girl looks nervously towards the conductor.

"I have been on this train before, but I cannot remember getting home."

The Christmas lights flicker. When you turn towards her again, her seat is empty, but her hot chocolate is still warm.

You hear someone crying in the next carriage.`,

            choices: [
                {
                    text: "Look for the girl",
                    next: "missingTicket"
                },
                {
                    text: "Stay in your seat",
                    next: "abandonedGirl",
                    consequence: "ignore"
                }
            ]
        },


        // Ignoring the girl

        abandonedGirl: {
            chapter: "Chapter 3",
            time: "12:00 AM",
            title: "The Empty Seat",
            image: "images/train.jpg",

            text: `You stay in your seat while the girl calls for help. The conductor closes the carriage door.

When you ask where she has gone, he looks confused.

"What girl?"

Nobody remembers her. Even her name disappears from the passenger list.

You realise that nobody will help you now.`,

            choices: [
                {
                    text: "Search for your golden ticket",
                    next: "missingTicket"
                },
                {
                    text: "Pretend nothing happened",
                    next: "frozenLake"
                }
            ]
        },


        // Missing ticket

        missingTicket: {
            chapter: "Chapter 3",
            time: "12:00 AM",
            title: "The Missing Golden Ticket",
            image: "images/missing-ticket.jpg",

            text: `You reach into your pocket, but your golden ticket is gone.

Something golden glimmers beneath a red velvet seat. Behind you, the conductor begins checking everyone's tickets.

A child without a ticket is escorted into another carriage.

You never see him again.`,

            removeItem: "Golden Ticket",

            choices: [
                {
                    text: "Search underneath the seat",
                    next: "frozenLake",
                    item: "Golden Ticket"
                },
                {
                    text: "Return to the other passengers",
                    next: "frozenLake"
                }
            ]
        },


        // Chapter 4

        frozenLake: {
            chapter: "Chapter 4",
            time: "12:00 AM",
            title: "Beneath the Frozen Lake",
            image: "images/frozen-lake.jpg",

            text: `The train travels across an enormous frozen lake surrounded by snowy mountains.

The children admire the beautiful winter landscape, but beneath the ice you notice a dark figure moving alongside the train.

Nobody else seems to notice it.

The figure slowly raises its head.`,

            choices: [
                {
                    text: "Look closer through the window",
                    next: "reflection",
                    consequence: "reflection"
                },
                {
                    text: "Close the curtains",
                    next: "northPole"
                }
            ]
        },


        // Reflection

        reflection: {
            chapter: "Chapter 4",
            time: "12:00 AM",
            title: "Something Beneath the Ice",
            image: "images/frozen-lake.jpg",

            text: `The figure beneath the ice looks exactly like you.

Your reflection smiles, even though you are not smiling. You step away from the window, but your reflection remains.

A voice whispers from inside the carriage.

"Christmas lasts forever here."

Something has followed you onto the train.`,

            choices: [
                {
                    text: "Step away from the window",
                    next: "northPole"
                },
                {
                    text: "Touch your reflection",
                    next: "reflectionEnding"
                }
            ]
        },


        // Chapter 5

        northPole: {
            chapter: "Chapter 5",
            time: "12:00 AM",
            title: "Welcome to the North Pole",
            image: "images/north-pole.jpg",

            text: `Thousands of golden lights illuminate a magnificent snowy village. Elves carry presents beneath an enormous Christmas tree.

The air smells of gingerbread, peppermint and pine.

Everything looks perfect, but every clock reads midnight.

An elf passes you carrying a present with your name on it. Something is moving inside.`,

            choices: [
                {
                    text: "Explore Santa's workshop",
                    next: "workshop"
                },
                {
                    text: "Visit the Christmas tree",
                    next: "silverBell"
                }
            ]
        },


        // Chapter 6

        workshop: {
            chapter: "Chapter 6",
            time: "12:00 AM",
            title: "Santa's Secret Workshop",
            image: "images/workshop.jpg",

            text: `Santa's workshop is filled with wooden toys, nutcrackers and beautifully wrapped presents.

Behind a hidden door, you discover photographs of every child on the train. Some are over a hundred years old.

Among them is a photograph of you.

Underneath it are the words:

"Expected arrival: Christmas Eve."`,

            choices: [
                {
                    text: "Take the mysterious photograph",
                    next: "watched",
                    item: "Old Photograph",
                    consequence: "watched"
                },
                {
                    text: "Leave before someone finds you",
                    next: "silverBell"
                }
            ]
        },


        // Being watched

        watched: {
            chapter: "Chapter 6",
            time: "12:00 AM",
            title: "You Were Not Supposed to See That",
            image: "images/workshop.jpg",

            text: `You hide the photograph inside your coat.

Behind you, a wooden nutcracker turns its head. Then another. Every toy is looking directly at you.

The door slowly begins to close.

You hear the conductor's voice.

"That does not belong to you."

The toys begin moving towards you.`,

            choices: [
                {
                    text: "Run towards the Christmas tree",
                    next: "silverBell"
                },
                {
                    text: "Hide inside the workshop",
                    next: "workshopEnding"
                }
            ]
        },


        // Chapter 7

        silverBell: {
            chapter: "Chapter 7",
            time: "12:00 AM",
            title: "The First Gift of Christmas",
            image: "images/silver-bell.jpg",

            text: `Beneath the enormous Christmas tree lies a beautiful silver bell tied with a red velvet ribbon.

A familiar voice whispers, "Ring it when you want to see the truth."

Across the town square, the conductor extends his hand.

"It's time to go home."

For some reason, he does not want you to touch the bell.`,

            choices: [
                {
                    text: "Take the silver bell",
                    next: "truth",
                    item: "Silver Bell"
                },
                {
                    text: "Trust the conductor",
                    next: "journeyHome"
                }
            ]
        },


        // The truth

        truth: {
            chapter: "Chapter 7",
            time: "12:01 AM",
            title: "The Christmas Illusion",
            image: "images/north-pole.jpg",

            text: `You ring the silver bell. For the first time, the clocks begin to move.

The cheerful music becomes distorted. Behind the village windows, you discover hundreds of trapped children.

The North Pole is an illusion, and the old photographs hold the memories the children need to return home.

The conductor is no longer smiling.`,

            choices: [
                {
                    text: "Use the photograph to free the children",
                    next: "secretEnding",
                    requires: "Old Photograph",
                    missing: "missingPhotograph"
                },
                {
                    text: "Run back to the train",
                    next: "journeyHome"
                }
            ]
        },


        // Missing photograph

        missingPhotograph: {
            chapter: "Chapter 7",
            time: "12:01 AM",
            title: "Forgotten Memories",
            image: "images/workshop.jpg",

            text: `Without the photograph, you cannot restore the children's memories.

They knock desperately against the windows.

"Please don't leave us here."

The train whistle sounds in the distance, and the Christmas lights begin going out.

Will you risk returning to the workshop or save yourself?`,

            choices: [
                {
                    text: "Return to the workshop",
                    next: "workshop"
                },
                {
                    text: "Hurry back to the train",
                    next: "journeyHome"
                }
            ]
        },


        // Final chapter

        journeyHome: {
            chapter: "Final Chapter",
            time: "12:02 AM",
            title: "The Last Train Home",
            image: "images/journey-home.jpg",

            text: `The Polar Express is preparing to leave. Snow falls heavily as the conductor stands beside the entrance.

"Your ticket, please."

Behind you, the Christmas village disappears into darkness. You can still hear the trapped children calling for help.

This is your last chance to return home.

But are you really going home?`,

            choices: [
                {
                    text: "Show your golden ticket",
                    next: "goodEnding",
                    requires: "Golden Ticket",
                    missing: "badEnding"
                },
                {
                    text: "Ring the silver bell",
                    next: "goodEnding",
                    requires: "Silver Bell",
                    missing: "badEnding"
                }
            ]
        },


        // Good ending

        goodEnding: {
            chapter: "Good Ending",
            time: "7:00 AM",
            title: "Christmas Morning",
            image: "images/christmas-morning.jpg",

            text: `You wake up in your bedroom. Warm sunlight shines through the window, and presents wait beneath the Christmas tree.

Your family calls your name. You run downstairs and embrace them.

Everything is exactly as you remember.

Somewhere outside, you hear a distant train whistle.

You close the curtains. You will never board that train again.`,

            choices: []
        },


        // Bad ending 1

        badEnding: {
            chapter: "Bad Ending",
            time: "12:00 AM",
            title: "The Eternal Passenger",
            image: "images/nightmare.jpg",

            text: `The conductor shakes his head.

"I'm afraid you cannot leave."

The train doors close, and Christmas music begins playing again.

Every year, new children board the train. You try to warn them, but nobody listens.

Eventually, you forget that you ever had a home.

It will always be Christmas Eve.`,

            choices: []
        },


        // Bad ending 2

        forgottenEnding: {
            chapter: "Bad Ending",
            time: "12:00 AM",
            title: "The Forgotten Passenger",
            image: "images/nightmare.jpg",

            text: `You finish the second cup. You feel warm, peaceful and strangely empty.

You cannot remember your family, your home or even your own name.

Years pass, but you never grow older.

Every Christmas Eve, you serve hot chocolate to new passengers.

Sometimes, a child asks your name.

You smile. You cannot remember.`,

            choices: []
        },


        // Bad ending 3

        falseEnding: {
            chapter: "Bad Ending",
            time: "12:00 AM",
            title: "The False Christmas",
            image: "images/false-christmas.jpg",

            text: `You wake up at home. Your family welcomes you with warm smiles.

But they keep repeating the same sentences, and every Christmas present is empty.

You open the front door, only to discover another identical living room.

Outside, the snow hangs motionless. The clock reads midnight.

Your family turns towards you.

"Merry Christmas."

You never really left the North Pole.`,

            choices: []
        },


        // Bad ending 4

        reflectionEnding: {
            chapter: "Bad Ending",
            time: "12:00 AM",
            title: "The Stolen Reflection",
            image: "images/frozen-lake.jpg",

            text: `Your reflection smiles and steps out of the glass.

Before you can scream, you find yourself trapped behind the window.

On Christmas morning, your family welcomes someone who looks exactly like you.

You watch them through every mirror in the house, screaming for help.

Nobody can hear you.

Your reflection has taken your life.`,

            choices: []
        },


        // Bad ending 5

        workshopEnding: {
            chapter: "Bad Ending",
            time: "12:00 AM",
            title: "Santa's Forgotten Toy",
            image: "images/workshop.jpg",

            text: `Your fingers become stiff, and your skin turns smooth and wooden.

You try to scream, but your mouth will not open.

The conductor places you on a shelf beside the nutcrackers.

"Merry Christmas."

Every year, you watch children through painted eyes, hoping someone will recognise you.

But you are only another Christmas decoration.`,

            choices: []
        },


        // Secret ending

        secretEnding: {
            chapter: "Secret Ending",
            time: "7:00 AM",
            title: "The True Magic of Christmas",
            image: "images/children-return-home.jpg",

            text: `Holding the photograph, you ring the silver bell. The trapped children begin remembering their families.

The Christmas village disappears as everyone boards the Polar Express.

The mysterious girl appears beside you.

"Thank you for believing."

For the first time in a hundred years, Christmas morning finally arrives.

You have broken the curse. Every child is finally going home.`,

            choices: []
        },


        // Alternative ending

        stayHome: {
            chapter: "Alternative Ending",
            time: "7:00 AM",
            title: "Until Next Christmas",
            image: "images/christmas-eve.jpg",

            text: `You return to your bedroom and watch the train disappear.

On Christmas morning, a golden ticket lies beside your pillow.

On the back, someone has written:

"Until next Christmas."

You throw the ticket away, but the following morning it returns.

No matter how many times you destroy it, it always comes back.

The train has not forgotten you.`,

            choices: []
        }

    };


    // Show scene

    function showScene(sceneName) {

        currentScene = sceneName;

        let scene = scenes[currentScene];

        title.textContent = scene.title;
        story.textContent = scene.text;
        image.src = scene.image;
        image.alt = scene.title;

        chapter.textContent = scene.chapter;
        time.textContent = scene.time;

        story.scrollTop = 0;


        // Play audio

        voice.pause();

        if (scene.audio) {

            voice.src = scene.audio;
            voice.currentTime = 0;

            voice.play().catch(function (error) {
                console.log(error);
            });

        }


        // Remove item

        if (scene.removeItem) {
            removeItem(scene.removeItem);
        }

        choices.innerHTML = "";


        // Create choice buttons

        for (let i = 0; i < scene.choices.length; i++) {

            let choice = scene.choices[i];
            let button = document.createElement("button");

            button.textContent = choice.text;
            button.classList.add("choice-button");

            button.addEventListener("click", function () {
                makeChoice(choice);
            });

            choices.appendChild(button);

        }


        // Ending button

        if (scene.choices.length === 0) {

            let button = document.createElement("button");

            button.textContent = "Begin a new journey";
            button.classList.add("choice-button");

            button.addEventListener("click", restartGame);

            choices.appendChild(button);

        }

        updateInventory();

    }


    // Player choices

    function makeChoice(choice) {

        // Check inventory

        if (choice.requires) {

            if (!inventory.includes(choice.requires)) {
                showScene(choice.missing);
                return;
            }

        }


        // Consequences

        if (choice.consequence === "memory") {
            memoryLost = true;
        }

        if (choice.consequence === "reflection") {
            reflectionFollowing = true;
        }

        if (choice.consequence === "trust") {
            girlTrust = true;
        }

        if (choice.consequence === "ignore") {
            girlTrust = false;
        }

        if (choice.consequence === "watched") {
            beingWatched = true;
        }


        // Collect item

        if (choice.item) {
            addItem(choice.item);
        }


        // Check ending

        if (choice.next === "goodEnding") {
            checkEnding(choice);
        } else {
            showScene(choice.next);
        }

    }


    // Check ending

    function checkEnding(choice) {

        if (choice.requires === "Silver Bell") {
            showScene("goodEnding");

        } else if (reflectionFollowing) {
            showScene("reflectionEnding");

        } else if (memoryLost) {
            showScene("falseEnding");

        } else if (beingWatched) {
            showScene("workshopEnding");

        } else if (girlTrust) {
            showScene("goodEnding");

        } else {
            showScene("falseEnding");
        }

    }


    // Add item

    function addItem(item) {

        if (!inventory.includes(item)) {
            inventory.push(item);
        }

        updateInventory();

    }


    // Remove item

    function removeItem(item) {

        let index = inventory.indexOf(item);

        if (index !== -1) {
            inventory.splice(index, 1);
        }

        updateInventory();

    }


    // Inventory

    function updateInventory() {

        if (inventory.length === 0) {
            inventoryText.textContent = "Empty";
        } else {
            inventoryText.textContent = inventory.join(" • ");
        }

    }


    // Restart game

    function restartGame() {

        inventory = [];

        memoryLost = false;
        reflectionFollowing = false;
        girlTrust = false;
        beingWatched = false;

        showScene("start");

    }

    restartButton.addEventListener("click", restartGame);


    // Snow

    function createSnow() {

        const snow = document.querySelector(".snow");

        for (let i = 0; i < 70; i++) {

            let snowflake = document.createElement("span");

            snowflake.classList.add("snowflake");

            snowflake.style.left = Math.random() * 100 + "%";
            snowflake.style.animationDuration = Math.random() * 10 + 6 + "s";
            snowflake.style.animationDelay = Math.random() * -15 + "s";
            snowflake.style.opacity = Math.random() * 0.7 + 0.3;

            snow.appendChild(snowflake);

        }

    }


    // Start game

    createSnow();
    showScene(currentScene);

});
