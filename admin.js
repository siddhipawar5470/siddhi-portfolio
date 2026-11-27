
import { auth, db } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import {
    collection,
    getDocs,
    query,
    orderBy
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const loginForm = document.getElementById("login-form");
const status = document.getElementById("login-status");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("admin-email").value;
    const password = document.getElementById("admin-password").value;

    status.textContent = "Logging in...";

    try {
        await signInWithEmailAndPassword(auth, email, password);

        status.textContent = "Login successful! 💗";

        const enquiryQuery = query(
            collection(db, "enquiries"),
            orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(enquiryQuery);

        const dashboard = document.createElement("div");
        dashboard.style.marginTop = "25px";

        const heading = document.createElement("h2");
        heading.textContent = `Your Enquiries (${snapshot.size})`;
        dashboard.appendChild(heading);

        snapshot.forEach((doc) => {
    const data = doc.data();

            const card = document.createElement("div");
            card.style.cssText =
                "background:#fff0f6;padding:15px;margin:12px 0;border-radius:12px;text-align:left;";

            const name = document.createElement("h3");
            name.textContent = data.name || "No name";

            const emailText = document.createElement("p");
            emailText.textContent = data.email || "";

            const message = document.createElement("p");
            message.textContent = data.message || "";

            card.append(name, emailText, message);
            dashboard.appendChild(card);
        });

        loginForm.replaceWith(dashboard);

        const logout = document.createElement("button");
        logout.textContent = "Logout";
        document.querySelector(".login-card").appendChild(logout);

        logout.addEventListener("click", async () => {
            await signOut(auth);
            window.location.reload();
        });

    } catch (error) {
        console.error(error);
        status.textContent = "Login failed or enquiries couldn't load. Please check your details.";
    }
});
