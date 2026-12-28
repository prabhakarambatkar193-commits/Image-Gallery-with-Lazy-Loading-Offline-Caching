// Register Service Worker
if ("serviceWorker" in navigator) {

    window.addEventListener("load", async () => {

        try {
            const registration =
                await navigator.serviceWorker.register(
                    "./service-worker.js"
                );

            console.log(
                "Service Worker Registered Successfully!",
                registration
            );

        } catch (error) {

            console.error(
                "Service Worker Registration Failed:",
                error
            );

        }

    });

} else {
    console.log("Service Worker is not supported.");
}


// Gallery image loading message
const images = document.querySelectorAll(".gallery img");

images.forEach((image) => {

    image.addEventListener("load", () => {
        console.log("Image loaded:", image.src);
    });

    image.addEventListener("error", () => {
        console.log("Image failed to load:", image.src);
    });

});