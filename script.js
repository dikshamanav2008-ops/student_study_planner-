
// ======================================
// STUDENT STUDY PLANNER
// JavaScript Complete Code
// ======================================


// 1. DISPLAY CURRENT DATE

document.getElementById("currentDate").textContent =
    new Date().toDateString();


// 2. LOAD SAVED TASKS

let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];


// 3. ADD NEW TASK

function addTask() {

    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: taskName,
        completed: false
    });

    input.value = "";

    saveTasks();
    displayTasks();
}


// 4. DISPLAY ALL TASKS

function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(function (task) {

        const li = document.createElement("li");

        // Create checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });


        // Create task text
        const span = document.createElement("span");

        span.textContent = task.name;
        span.className = "task-text";

        if (task.completed) {
            span.classList.add("completed");
        }


        // Create delete button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function () {

            tasks = tasks.filter(function (t) {
                return t.id !== task.id;
            });

            saveTasks();
            displayTasks();

        });


        li.append(checkbox, span, deleteButton);

        taskList.appendChild(li);

    });

    updateStats();

}


// 5. UPDATE TASK COUNTERS AND PROGRESS BAR

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        t => t.completed
    ).length;

    const pending = total - completed;


    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("pendingTasks").textContent = pending;


    // Calculate progress percentage

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);


    document.getElementById("progressPercent").textContent =
        progress + "%";

    document.getElementById("progressFill").style.width =
        progress + "%";


    // Progress message

    let message = "Start completing your tasks!";

    if (progress === 100 && total > 0) {

        message = "Amazing! All tasks completed!";

    } else if (progress > 0) {

        message = "Great work! Keep going!";

    }

    document.getElementById("progressMessage").textContent =
        message;

}


// 6. SAVE TASKS IN LOCAL STORAGE

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// 7. SAVE STUDY NOTES

function saveNotes() {

    const notes = document.getElementById("notesInput").value;

    localStorage.setItem("studyNotes", notes);

    document.getElementById("noteMessage").textContent =
        "Your notes have been saved successfully!";

}


// 8. LOAD SAVED NOTES

document.getElementById("notesInput").value =
    localStorage.getItem("studyNotes") || "";


// 9. LOAD SAVED TIMETABLE

let schedules = JSON.parse(
    localStorage.getItem("schedules")
) || [];


// 10. ADD NEW STUDY SCHEDULE

function addSchedule() {

    const subject = document.getElementById("subjectInput").value.trim();

    const time = document.getElementById("timeInput").value;

    const topic = document.getElementById("topicInput").value.trim();


    if (subject === "" || time === "" || topic === "") {

        alert("Please fill all timetable fields!");

        return;

    }


    schedules.push({

        id: Date.now(),

        subject: subject,

        time: time,

        topic: topic

    });


    localStorage.setItem(
        "schedules",
        JSON.stringify(schedules)
    );


    // Clear input fields

    document.getElementById("subjectInput").value = "";

    document.getElementById("timeInput").value = "";

    document.getElementById("topicInput").value = "";


    displaySchedules();

}


// 11. DISPLAY STUDY TIMETABLE

function displaySchedules() {

    const list = document.getElementById("scheduleList");

    list.innerHTML = "";


    // Arrange schedules according to time

    schedules.sort(function (a, b) {

        return a.time.localeCompare(b.time);

    });


    schedules.forEach(function (item) {

        const li = document.createElement("li");


        // Create schedule details

        const details = document.createElement("div");

        details.className = "schedule-details";

        details.textContent =
            item.time + " - " + item.subject + " : " + item.topic;


        // Create delete button

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";


        deleteBtn.addEventListener("click", function () {

            schedules = schedules.filter(function (s) {

                return s.id !== item.id;

            });


            localStorage.setItem(
                "schedules",
                JSON.stringify(schedules)
            );


            displaySchedules();

        });


        li.append(details, deleteBtn);

        list.appendChild(li);

    });

}


// 12. LOAD ALL DATA WHEN WEBSITE OPENS

displayTasks();

displaySchedules();


// ======================================
// END OF STUDENT STUDY PLANNER
// ======================================
