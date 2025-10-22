const buttons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll("main section");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const target = button.getAttribute("data-section");
        
        sections.forEach(section => {
            section.classList.remove("active");
            if (section.id === target) {
                section.classList.add("active");
            }
        });
    });
});