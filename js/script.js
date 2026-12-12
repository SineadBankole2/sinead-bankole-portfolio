// Interactive Project Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");
const projectCount = document.getElementById("projectCount");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        // Identify the selected category
        const selectedCategory = this.dataset.filter;

        // Update the active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
            btn.setAttribute("aria-pressed", "false");
        });

        this.classList.add("active");
        this.setAttribute("aria-pressed", "true");

        let visibleProjects = 0;

        // Display matching projects
        projectItems.forEach(project => {

            const category = project.dataset.category;

            if (selectedCategory === "all" ||
                category === selectedCategory) {

                project.classList.remove("d-none");
                visibleProjects++;

            } else {

                project.classList.add("d-none");

            }
        });

        // Dynamically update the project count
        projectCount.textContent =
            `Showing ${visibleProjects} ${
                visibleProjects === 1 ? "project" : "projects"
            }`;

    });

});

// Custom Feature 2: Copy Email Address

const copyEmailBtn = document.getElementById("copyEmailBtn");
const contactEmail = document.getElementById("contactEmail");
const copyMessage = document.getElementById("copyMessage");

copyEmailBtn.addEventListener("click", async function () {

    try {

        await navigator.clipboard.writeText(
            contactEmail.textContent.trim()
        );

        copyMessage.textContent = "Email copied successfully!";

        copyEmailBtn.innerHTML =
            '<i class="bi bi-check-lg me-2"></i> Copied!';

        setTimeout(function () {

            copyEmailBtn.innerHTML =
                '<i class="bi bi-clipboard me-2"></i> Copy Email Address';

            copyMessage.textContent = "";

        }, 3000);

    } catch (error) {

        copyMessage.textContent =
            "Unable to copy. Please copy the email manually.";

    }

});