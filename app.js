// Global firebase object is available from the compat script tags in index.html

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCWmroO9JKs_XNY0mEnZ2GP_zLHMl5F3zY",
  authDomain: "authentication-1481b.firebaseapp.com",
  projectId: "authentication-1481b",
  storageBucket: "authentication-1481b.firebasestorage.app",
  messagingSenderId: "634776929366",
  appId: "1:634776929366:web:825d6aea0467c8bc43a7f7"
};

// Initialize Firebase using the compat API
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Reference to collection
const todosRef = db.collection("todos");

// Add Todo function
async function addTodo() {
    const input = document.getElementById("todo-input");
    const text = input.value;

    if (text.trim() === "") return;

    // Clear input right away for responsive feel
    input.value = "";

    try {
        await todosRef.add({
            text: text,
            createdAt: Date.now()
        });
    } catch (error) {
        console.error("Error adding document: ", error);
        alert("Failed to add task! Check console for details.");
    }
}

// Expose globally
window.addTodo = addTodo;

// Attach event listeners safely
document.addEventListener("DOMContentLoaded", () => {
    const btnAdd = document.querySelector('.btn-add');
    if (btnAdd) {
        btnAdd.addEventListener('click', addTodo);
    }

    const inputEl = document.getElementById("todo-input");
    if (inputEl) {
        inputEl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addTodo();
            }
        });
    }
});

// Real-time listener
todosRef.orderBy('createdAt', 'desc').onSnapshot((snapshot) => {
    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    snapshot.forEach((docItem) => {
        const li = document.createElement("li");
        li.className = "todo-item";

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = docItem.data().text;

        const btn = document.createElement("button");
        btn.className = "btn-delete";
        btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>`;

        btn.onclick = async () => {
            await todosRef.doc(docItem.id).delete();
        };

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });
});