function saveData() {

    // 1️⃣ Input values lena
    let website = document.getElementById("website").value;
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // 2️⃣ Validation (empty check)
    if (website === "" || username === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    // 3️⃣ Object banana
    let account = {
        website: website,
        username: username,
        password: password
    };

    // 4️⃣ LocalStorage me save karna
    let existingData = JSON.parse(localStorage.getItem("accounts")) || [];
    existingData.push(account);
    localStorage.setItem("accounts", JSON.stringify(existingData));

    // 5️⃣ Input clear karna
    document.getElementById("website").value = "";
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    // 6️⃣ List update karna
    displayData();
}
function displayData() {

    let dataList = document.getElementById("data-list");
    dataList.innerHTML = "";

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    accounts.forEach(function(account) {

        let div = document.createElement("div");
        div.innerHTML = `
            <p><b>Website:</b> ${account.website}</p>
            <p><b>Username:</b> ${account.username}</p>
            <p><b>Password:</b> ${account.password}</p>
            <hr>
        `;

        dataList.appendChild(div);
    });
}
window.onload = function() {
    displayData();
};
function deleteData(index) {
    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    accounts.splice(index, 1);
    localStorage.setItem("accounts", JSON.stringify(accounts));
    displayData();
}
accounts.forEach((item, index) => {
    dataList.innerHTML += `
        <div>
            <strong>${item.website}</strong><br>
            ${item.username} <br>
            ${item.password}
            <button onclick="deleteData(${index})">Delete</button>
        </div>
        <hr>
    `;
});
function displayData() {
    let dataList = document.getElementById("data-list");
    dataList.innerHTML = "";

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    accounts.forEach((acc, index) => {
        let div = document.createElement("div");
        div.className = "account";

        div.innerHTML = `
            <p><strong>Website:</strong> ${acc.website}</p>
            <p><strong>Username:</strong> ${acc.username}</p>
            <p>
                <strong>Password:</strong> 
                <span id="pass-${index}" style="letter-spacing:2px;">••••••</span>
                <button onclick="togglePassword(${index}, '${acc.password}')">Show</button>
            </p>
            <button onclick="deleteAccount(${index})">Delete</button>
            <hr>
        `;

        dataList.appendChild(div);
    });
}
function togglePassword(index, realPassword) {
    let passSpan = document.getElementById(`pass-${index}`);

    if (passSpan.innerText === "••••••") {
        passSpan.innerText = realPassword;
    } else {
        passSpan.innerText = "••••••";
    }
}
function deleteAccount(index) {
    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    accounts.splice(index, 1);

    localStorage.setItem("accounts", JSON.stringify(accounts));

    displayData();
}
window.onload = displayData;
function searchData() {
    let input = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("#data-list div");

    items.forEach(function(item) {
        let text = item.innerText.toLowerCase();
        if (text.includes(input)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}

function deleteData(index) {

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    accounts.splice(index, 1);

    localStorage.setItem("accounts", JSON.stringify(accounts));

    displayData();
}

function displayData() {
    let dataList = document.getElementById("data-list");
    dataList.innerHTML = "";

    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    accounts.forEach((account, index) => {
        dataList.innerHTML += `
        <div class="account">
            <p><strong>Website:</strong> ${account.website}</p>
            <p><strong>Username:</strong> ${account.username}</p>
            <p>
                <strong>Password:</strong> 
                <span id="pass-${index}">******</span>
                <button onclick="togglePassword(${index}, '${account.password}')">Show</button>
                <button onclick="copyPassword('${account.password}')">Copy</button>
            </p>
            <button onclick="deleteData(${index})">Delete</button>
        </div>
        `;
    });
}
function togglePassword(index, realPass) {
    let passField = document.getElementById(`pass-${index}`);

    if (passField.innerText === "******") {
        passField.innerText = realPass;
    } else {
        passField.innerText = "******";
    }
}

function copyPassword(password) {
    navigator.clipboard.writeText(password);
    alert("Password Copied!");
}

function deleteData(index) {
    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    accounts.splice(index, 1);
    localStorage.setItem("accounts", JSON.stringify(accounts));
    displayData();
}
function searchWebsite() {
    let searchValue = document.getElementById("search").value.toLowerCase();
    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];
    let dataList = document.getElementById("data-list");
    dataList.innerHTML = "";

    accounts.forEach((account, index) => {
        if (account.website.toLowerCase().includes(searchValue)) {
            dataList.innerHTML += `
            <div class="account">
                <p><strong>Website:</strong> ${account.website}</p>
                <p><strong>Username:</strong> ${account.username}</p>
                <p>
                    <strong>Password:</strong> 
                    <span id="pass-${index}">******</span>
                    <button onclick="togglePassword(${index}, '${account.password}')">Show</button>
                    <button onclick="copyPassword('${account.password}')">Copy</button>
                </p>
                <button onclick="deleteData(${index})">Delete</button>
            </div>
            `;
        }
    });
}
