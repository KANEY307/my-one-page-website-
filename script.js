
// PROFESSIONAL TITLE ANIMATION

const roles = [
    "AI Data Annotation Specialist",
    "Video Annotation Specialist",
    "Multilingual AI Trainer",
    "Prompt Engineering Specialist"
];

const roleElement = document.querySelector(".animated-role");

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function animateTyping() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    roleElement.textContent =
        currentRole.substring(0, characterIndex);

    let speed = deleting ? 45 : 85;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        speed = 1800;
    }

    else if (deleting && characterIndex === 0) {
        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;
    }

    setTimeout(animateTyping, speed);
}

animateTyping();
