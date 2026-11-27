
import { collection, addDoc, serverTimestamp }
from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import { db } from "./firebase.js";

const form = document.getElementById("enquiry-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Sending your enquiry...";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    try {
        await addDoc(collection(db, "enquiries"), {
            name,
            email,
            message,
            createdAt: serverTimestamp()
        });

        status.textContent = "Enquiry sent successfully! 💗";
        form.reset();

    } catch (error) {
        console.error("Enquiry error:", error);
        status.textContent = "Sorry, something went wrong. Please try again.";
    } finally {
        button.disabled = false;
    }
});
