const API_URL = 'http://localhost:5000/api/students';

const form = document.getElementById('studentForm');
const studentBody = document.getElementById('studentBody');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const studentIdField = document.getElementById('studentId');
const nameField = document.getElementById('name');
const courseField = document.getElementById('course');
const emailField = document.getElementById('email');

// Fetch and render all students
async function loadStudents() {
    const res = await fetch(API_URL);
    const students = await res.json();
    studentBody.innerHTML = '';
    students.forEach(s => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${s.id}</td>
            <td>${s.name}</td>
            <td>${s.course}</td>
            <td>${s.email}</td>
            <td>
                <button class="edit-btn" onclick="editStudent(${s.id}, '${s.name}', '${s.course}', '${s.email}')">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${s.id})">Delete</button>
            </td>
        `;
        studentBody.appendChild(row);
    });
}

// Create or update on submit
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = studentIdField.value;
    const payload = {
        name: nameField.value,
        course: courseField.value,
        email: emailField.value,
    };

    if (id) {
        await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
    } else {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        });
    }

    resetForm();
    loadStudents();
});

function editStudent(id, name, course, email) {
    studentIdField.value = id;
    nameField.value = name;
    courseField.value = course;
    emailField.value = email;
    submitBtn.textContent = 'Update Student';
    cancelBtn.style.display = 'inline-block';
}

async function deleteStudent(id) {
    if (!confirm('Delete this student?')) return;
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    loadStudents();
}

cancelBtn.addEventListener('click', resetForm);

function resetForm() {
    form.reset();
    studentIdField.value = '';
    submitBtn.textContent = 'Add Student';
    cancelBtn.style.display = 'none';
}

loadStudents();
