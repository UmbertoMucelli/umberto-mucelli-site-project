/* My-Picture-Message */

document.addEventListener("DOMContentLoaded", function () {
    let myPictureImg = document.getElementById("my-personal-img");
    let myPictureMsg = document.getElementById("my-personal-msg");

    myPictureImg.addEventListener("click", function () {
        myPictureMsg.style.display = "block"; // shows message
        setTimeout(() => {
            myPictureMsg.style.display = "none"; // hides message
        }, 5000);
    });

    // Hamburger Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const sideNav = document.getElementById("sideNav");
    const menuOverlay = document.getElementById("menuOverlay");

    if (menuToggle && sideNav && menuOverlay) {
        menuToggle.addEventListener("click", function () {
            sideNav.classList.toggle("active");
            menuOverlay.classList.toggle("active");
        });

        // Close menu when clicking on overlay
        menuOverlay.addEventListener("click", function () {
            sideNav.classList.remove("active");
            menuOverlay.classList.remove("active");
        });

        // Close menu when clicking on a link (mobile)
        const navLinks = document.querySelectorAll(".nav-links");
        navLinks.forEach(link => {
            link.addEventListener("click", function () {
                if (window.innerWidth <= 768) {
                    sideNav.classList.remove("active");
                    menuOverlay.classList.remove("active");
                }
            });
        });

        // Handle window resize
        window.addEventListener("resize", function () {
            if (window.innerWidth > 768) {
                sideNav.classList.remove("active");
                menuOverlay.classList.remove("active");
            }
        });
    }

    // Modal System for Details
    const detailsElements = document.querySelectorAll("details");

    detailsElements.forEach((detail, index) => {
        const summary = detail.querySelector("summary");
        const content = detail.querySelector("div, p");

        if (summary && content) {
            // Prevent default details behavior
            summary.addEventListener("click", function (e) {
                e.preventDefault();
                detail.open = false; // Keep details closed

                // Create or get modal overlay
                let modalOverlay = document.getElementById(`modal-overlay-${index}`);
                if (!modalOverlay) {
                    modalOverlay = document.createElement("div");
                    modalOverlay.id = `modal-overlay-${index}`;
                    modalOverlay.className = "modal-overlay";
                    document.body.appendChild(modalOverlay);

                    // Create modal content
                    const modalContent = document.createElement("div");
                    modalContent.className = "modal-content";

                    // Create close button
                    const closeBtn = document.createElement("button");
                    closeBtn.className = "modal-close";
                    closeBtn.setAttribute("aria-label", "Close modal");

                    // Create modal title
                    const modalTitle = document.createElement("h2");
                    modalTitle.className = "modal-title";
                    modalTitle.textContent = summary.textContent.trim();
                    modalTitle.style.cssText = "color: gold; font-size: 28px; margin-bottom: 20px; padding-bottom: 15px; border-bottom: 2px solid gold;";

                    // Clone content
                    const clonedContent = content.cloneNode(true);
                    clonedContent.style.display = "block";

                    modalContent.appendChild(closeBtn);
                    modalContent.appendChild(modalTitle);
                    modalContent.appendChild(clonedContent);
                    modalOverlay.appendChild(modalContent);

                    // Close modal handlers
                    closeBtn.addEventListener("click", function () {
                        closeModal(modalOverlay);
                    });

                    modalOverlay.addEventListener("click", function (e) {
                        if (e.target === modalOverlay) {
                            closeModal(modalOverlay);
                        }
                    });

                    // Close on Escape key
                    document.addEventListener("keydown", function (e) {
                        if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
                            closeModal(modalOverlay);
                        }
                    });
                }

                // Open modal
                setTimeout(() => {
                    modalOverlay.classList.add("active");
                    document.body.style.overflow = "hidden"; // Prevent background scrolling
                }, 10);
            });
        }
    });

    function closeModal(modalOverlay) {
        modalOverlay.classList.remove("active");
        document.body.style.overflow = ""; // Restore scrolling
    }
});

fetch("./articles.json")
    .then(response => response.json())
    .then(articles => {
        const container = document.querySelector(".blog__scroll-content");

        articles.forEach(article => {
            const card = document.createElement("div");
            card.addEventListener("click", () => window.location.href = `article.html?id=${article.id}`);
            card.classList.add("blog-items");
            card.textContent = article.title;
            container.appendChild(card);
        });
    })
    .catch(error => console.error(error));

/* 
// Temperature-Value
const temperature = prompt("Enter a temperature value: ");

if (temperature > 30) {
   console.log("Vamos a la playa!");
} else if (temperature < 0) {
   console.log("It's freezing cold outside!!!");
} else {
   console.log("It's okay...");
}


// Ping-Pong-Game
 [HTML]
    
 <body>
     <button onclick="clickMe()">Click me!</button>
     <h1 id="title"></h1> 
</body>

 [JS]

function clickMe() {
   const number = prompt("Enter a value here: ");
 
   if (number % 3 == 0 && number % 5 == 0) {
    document.getElementById("title").innerHTML = "ping-pong";
} else if (number % 3 == 0) {
    document.getElementById("title").innerHTML = "ping";
} else if (number % 5 == 0){
    document.getElementById("title").innerHTML = "pong";
} else {
    document.getElementById("title").innerHTML = number;
}

}


// Tombola-Game
[HTML]

 <button onclick="printNumberBetween()">Random Number Between 1 and 100</button>

 [JS]

function printNumberBetween() {
    const randomNumber = Math.random();
    const numberBetween = Math.ceil(randomNumber * 100);
    console.log(numberBetween);
}

printNumberBetween();


// Sum-Entering-2-Values

[HTML]

<h1 id="space1">Num1: </h1>
<h1 id="space2">Num2: </h1>
<h1 id="text"></h1>

[JS]

const num1 = parseInt(prompt("Enter num1: "));
const num2 = parseInt(prompt("Enter num2: "));


function sum(num1, num2) {
    return num1 + num2;
}

const result = sum(num1, num2);
document.getElementById("space1").innerHTML = "Num1: " + num1;
document.getElementById("space2").innerHTML = "Num2: " + num2;
document.getElementById("text").innerHTML = "Result: " + result;

*/