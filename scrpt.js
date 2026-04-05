document.body.addEventListener(
	"contextmenu",
	(e) => {
		e.preventDefault();
	},
	false
);
document.addEventListener("DOMContentLoaded", function () {
	const menuBtn = document.getElementById("menuBtn");
	const nav = document.querySelector("nav");

	menuBtn.addEventListener("click", function () {
		nav.classList.toggle("show");
	});
});

// scroll Animation
document.addEventListener("DOMContentLoaded", function () {
	const sections = document.querySelectorAll(".section");

	window.addEventListener("scroll", function () {
		const scrollPosition = window.scrollY;

		sections.forEach(function (section) {
			const sectionTop = section.offsetTop;
			const sectionHeight = section.offsetHeight;

			if (
				scrollPosition >= sectionTop - sectionHeight / 1.5 &&
				scrollPosition < sectionTop + sectionHeight / 1.5
			) {
				section.classList.add("active");
			} else {
				section.classList.remove("active");
			}
		});
	});
});

//nav hovering effect
document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.getElementById(".categories");
    const nav = document.querySelector(".dropdown-menu");

    menuBtn.addEventListener("click", function () {
        nav.classList.toggle("show");
    });
});

function showSubmenu(submenuId) {
    const submenus = document.querySelectorAll(".submenu");
    
    submenus.forEach(submenu => {
        submenu.style.display = "none";
    });

    const selectedSubmenu = document.getElementById(submenuId);
    selectedSubmenu.style.display = "block";
}


// home carousel
document.addEventListener("DOMContentLoaded", function () {
	const carousel = document.querySelector(".carousel");
	const prevButton = document.querySelector(".prev");
	const nextButton = document.querySelector(".next");
	const dotsContainer = document.querySelector(".dots");

	const slides = document.querySelectorAll(".slide");
	const totalSlides = slides.length;
	let currentIndex = 0;

	// Add dots based on the number of slides
	for (let i = 0; i < totalSlides; i++) {
		const dot = document.createElement("div");
		dot.classList.add("dot");
		dotsContainer.appendChild(dot);
		dot.addEventListener("click", () => goToSlide(i));
	}

	const dots = document.querySelectorAll(".dot");

	function updateDots() {
		dots.forEach((dot, i) => {
			dot.classList.toggle("active", i === currentIndex);
		});
	}

	function goToSlide(index) {
		currentIndex = index;
		updateDots();
		const translateValue = -index * 100 + "%";
		carousel.style.transform = "translateX(" + translateValue + ")";
	}

	function nextSlide() {
		currentIndex = (currentIndex + 1) % totalSlides;
		goToSlide(currentIndex);
	}

	function prevSlide() {
		currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
		goToSlide(currentIndex);
	}

	// Event listeners for next and previous buttons
	nextButton.addEventListener("click", nextSlide);
	prevButton.addEventListener("click", prevSlide);

	// Initial setup
	updateDots();
});

// cards carousel
document.addEventListener("DOMContentLoaded", function () {
	// Section 2 - Cards Carousel
	const cardContainerSection2 = document.querySelector("#section2 .cards");
	const prevButtonSection2 = document.querySelector("#section2 .prev-btn");
	const nextButtonSection2 = document.querySelector("#section2 .next-btn");

	const cardDataSection2 = [
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230918/f9bbfae8bf7058a950a5c19506128dfc.png",
			title: "LAVA ME 4 Carbon",
			description: "From $999.00",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230918/c692cd30045d564821e6c78feb959c4a.png",
			title: "LAVA ME 4 Spruce",
			description: "From $699.00",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230918/02a8b8441420ec7a444dbfe3d82beccc.png",
			title: "LAVA ME play",
			description: "From $399.00",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230704/ea2c89c84d7e5e96e4ba5db7c0f9dcf4.png",
			title: "LAVA ME 3",
			description: "From $639.00",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230918/c692cd30045d564821e6c78feb959c4a.png",
			title: "BLUE LAVA Touch",
			description: "From $399.00",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230704/ea2c89c84d7e5e96e4ba5db7c0f9dcf4.png",
			title: "BLUE LAVA Original",
			description: "From $249.00",
		},
	];

	let currentIndexSection2 = 0;

	function displayCardsSection2(startIndex) {
		const endIndex = startIndex + 3;
		const cardsToShow = cardDataSection2.slice(startIndex, endIndex);

		cardContainerSection2.innerHTML = "";

		cardsToShow.forEach((data) => {
			const card = document.createElement("div");
			card.classList.add("card");

			const img = document.createElement("img");
			img.src = data.image;
			img.alt = data.title;

			const title = document.createElement("h3");
			title.textContent = data.title;

			const description = document.createElement("p");
			description.textContent = data.description;

			card.appendChild(img);
			card.appendChild(title);
			card.appendChild(description);
			cardContainerSection2.appendChild(card);
		});

		const translateValue = -startIndex * 15 + "%";
		cardContainerSection2.style.transform =
			"translateX(" + translateValue + ")";

		updateButtonVisibilitySection2(startIndex);
	}

	function changeCardsSection2(direction) {
		const newIndex =
			(currentIndexSection2 + direction + cardDataSection2.length) %
			cardDataSection2.length;
		if (newIndex !== currentIndexSection2) {
			currentIndexSection2 = newIndex;
			displayCardsSection2(currentIndexSection2);
		}
	}

	function updateButtonVisibilitySection2(startIndex) {
		prevButtonSection2.style.opacity = startIndex === 0 ? 0 : 1;
		nextButtonSection2.style.opacity =
			startIndex >= cardDataSection2.length - 3 ? 0 : 1;
	}

	// Event listeners for next and previous buttons in Section 2
	nextButtonSection2.addEventListener("click", () => changeCardsSection2(1));
	prevButtonSection2.addEventListener("click", () => changeCardsSection2(-1));

	// Initial setup for Section 2
	displayCardsSection2(currentIndexSection2);

	// Section 3 - Sound Cards
	const cardContainerSection3 = document.querySelector(
		"#section3 .custom-cards"
	);
	const prevButtonSection3 = document.querySelector(
		"#section3 .sound-prev-btn"
	);
	const nextButtonSection3 = document.querySelector(
		"#section3 .sound-next-btn"
	);

	const cardDataSection3 = [
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/577b9ff5b47e3f33151a4d1ee6ab0bce.jpg",
			title: "Card 1",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/b896f5652108b380e3bd3333e4c969a8.jpg",
			title: "Card 2",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/0aa7717a9061f0c83f628cf3c7d42b6e.jpg",
			title: "Card 3",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/b8d5b820559857f309b385472abf006f.jpg",
			title: "Card 4",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/3a47d9e7c3adea01d76b2829672057a9.jpg",
			title: "Card 5",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/009e64e59002ff907e0014bcba00c394.jpg",
			title: "Card 6",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230630/d15f2604a1058b3ee54cc23bf74d83e2.jpg",
			title: "Card 7",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230704/d2235cf90ea42b14fb0dad1a0f799ef2.jpg",
			title: "Card 8",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230704/3de5be27224b24e55b39f3bd03ec8712.png",
			title: "Card 9",
		},
		{
			image:
				"https://attach-cdn.lavamusic.com/attach/10001/20230704/96b8417e20bdf021be339ac79b28664c.png",
			title: "Card 10",
		},
	];

	let currentIndexSection3 = 0;

	function displayCardsSection3(startIndex) {
		const endIndex = startIndex + 4;
		const cardsToShow = cardDataSection3.slice(startIndex, endIndex);

		cardContainerSection3.innerHTML = "";

		cardsToShow.forEach((data) => {
			const card = document.createElement("div");
			card.classList.add("sound-card");

			const img = document.createElement("img");
			img.src = data.image;
			img.alt = data.title;

			const playButton = document.createElement("button");
			playButton.classList.add("custom-play-btn");
			playButton.textContent = "▶️";
			playButton.addEventListener("click", () => playVideo(data.title));

			card.appendChild(img);
			card.appendChild(playButton);
			cardContainerSection3.appendChild(card);
		});

		const translateValue = -startIndex * 15 + "%";
		cardContainerSection3.style.transform =
			"translateX(" + translateValue + ")";

		updateButtonVisibilitySection3(startIndex);
	}

	function changeCardsSection3(direction) {
		const newIndex =
			(currentIndexSection3 + direction + cardDataSection3.length) %
			cardDataSection3.length;
		if (newIndex !== currentIndexSection3) {
			currentIndexSection3 = newIndex;
			displayCardsSection3(currentIndexSection3);
		}
	}

	function updateButtonVisibilitySection3(startIndex) {
		prevButtonSection3.style.opacity = startIndex === 0 ? 0 : 1;
		nextButtonSection3.style.opacity =
			startIndex >= cardDataSection3.length - 4 ? 0 : 1;
	}

	// Event listeners for next and previous buttons in Section 3
	nextButtonSection3.addEventListener("click", () => changeCardsSection3(1));
	prevButtonSection3.addEventListener("click", () => changeCardsSection3(-1));

	// Initial setup for Section 3
	displayCardsSection3(currentIndexSection3);
});

function playVideo(cardTitle) {
	//logic for playing video goes here
	console.log(`Playing video for ${cardTitle}`);
}

function showPopup() {
	document.getElementById("popup").style.display = "flex";
}

// Function to hide popup
function hidePopup() {
	document.getElementById("popup").style.display = "none";
}