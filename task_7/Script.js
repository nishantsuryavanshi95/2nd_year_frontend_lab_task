let taskInput = document.getElementById("taskInput");

        let taskList = document.getElementById("taskList");

        let addBtn = document.getElementById("addBtn");



        addBtn.addEventListener("click", function() {

            let task = taskInput.value.trim();

            if (task === "") {
                alert("Please enter a task!");
                return;
            }


            let li = document.createElement("li");

            li.textContent = task;


            let deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Remove";

            deleteBtn.className = "delete";


            deleteBtn.addEventListener("click", function() {

                li.remove();

            });

            li.appendChild(deleteBtn);

            taskList.appendChild(li);

            taskInput.value = "";

        });

        let mainImage = document.getElementById("mainImage");

        let thumbnails = document.querySelectorAll(".thumbnails img");


        thumbnails.forEach(function(image) {

            image.addEventListener("click", function() {

                mainImage.src = image.src;

            });

        });
